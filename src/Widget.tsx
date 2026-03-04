import { useState, useEffect, useCallback } from "preact/hooks";
import type { Fixture, LeaderboardEntry, Pundit, PunditPrediction } from "./supabase";
import {
  getCurrentGameweek,
  getFixtures,
  getLeaderboard,
  getPundits,
  getPunditPredictions,
} from "./supabase";
import { TEAM_CRESTS, PUNDIT_INFO } from "./data";

type Tab = "predict" | "leaderboard" | "pundits";

interface WidgetConfig {
  theme?: "light" | "dark";
  accent?: string;
  showPundits?: boolean;
  showLeaderboard?: boolean;
  partnerId?: string;
}

function formatKickoff(iso: string): string {
  const d = new Date(iso);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const h = d.getHours().toString().padStart(2, "0");
  const m = d.getMinutes().toString().padStart(2, "0");
  return `${days[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1} · ${h}:${m}`;
}

function Spinner() {
  return (
    <div class="pw-loading">
      <div class="pw-spinner" />
      Loading fixtures...
    </div>
  );
}

// --- Match Card (Predicts app replica) ---
function MatchCard({
  fixture,
  punditPicks,
  scores,
  isLocked,
  onAdjust,
  onLock,
}: {
  fixture: Fixture;
  punditPicks: PunditPrediction[];
  scores: [number, number];
  isLocked: boolean;
  onAdjust: (side: 0 | 1, dir: 1 | -1) => void;
  onLock: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isFinished = fixture.status === "finished";
  const isLive = fixture.status === "live";
  const canPredict =
    fixture.status === "scheduled" && new Date(fixture.kickoff) > new Date();

  const homeCrest = TEAM_CRESTS[fixture.home_team] || "";
  const awayCrest = TEAM_CRESTS[fixture.away_team] || "";

  const showResult = isFinished && fixture.home_goals != null;

  return (
    <div class="pw-match-card">
      {/* Main card - clickable */}
      <div
        class={`pw-match-main ${expanded ? "pw-match-main-expanded" : ""}`}
        onClick={() => punditPicks.length > 0 && setExpanded(!expanded)}
        style={punditPicks.length > 0 ? "cursor: pointer;" : ""}
      >
        {/* Team badges + scores */}
        <div class="pw-match-content">
          {/* Home team */}
          <div class="pw-team">
            {homeCrest && (
              <img src={homeCrest} alt={fixture.home_team} class="pw-team-crest" />
            )}
            <span class="pw-team-name">{fixture.home_team}</span>
          </div>

          {/* Score area */}
          <div class="pw-match-score-area">
            {showResult ? (
              <>
                {/* FT result */}
                <div class="pw-ft-label">FT</div>
                <div class="pw-ft-scores">
                  <div class="pw-score-box pw-score-box-result">
                    {fixture.home_goals}
                  </div>
                  <span class="pw-score-dash">-</span>
                  <div class="pw-score-box pw-score-box-result">
                    {fixture.away_goals}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Prediction score pickers */}
                <div class="pw-predict-row">
                  {canPredict && !isLocked && (
                    <div class="pw-score-controls">
                      <button
                        class="pw-score-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdjust(0, 1);
                        }}
                      >
                        +
                      </button>
                      <button
                        class="pw-score-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdjust(0, -1);
                        }}
                      >
                        −
                      </button>
                    </div>
                  )}
                  <div
                    class={`pw-score-box ${isLocked ? "pw-score-box-locked" : "pw-score-box-input"}`}
                  >
                    {scores[0]}
                  </div>
                  <span class="pw-score-dash">vs</span>
                  <div
                    class={`pw-score-box ${isLocked ? "pw-score-box-locked" : "pw-score-box-input"}`}
                  >
                    {scores[1]}
                  </div>
                  {canPredict && !isLocked && (
                    <div class="pw-score-controls">
                      <button
                        class="pw-score-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdjust(1, 1);
                        }}
                      >
                        +
                      </button>
                      <button
                        class="pw-score-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdjust(1, -1);
                        }}
                      >
                        −
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Away team */}
          <div class="pw-team">
            {awayCrest && (
              <img src={awayCrest} alt={fixture.away_team} class="pw-team-crest" />
            )}
            <span class="pw-team-name">{fixture.away_team}</span>
          </div>
        </div>

        {/* Bottom row: kickoff + lock/status */}
        <div class="pw-match-footer">
          <span class="pw-kickoff">{formatKickoff(fixture.kickoff)}</span>

          <div class="pw-match-actions">
            {punditPicks.length > 0 && (
              <span class="pw-ai-badge">
                🤖 {punditPicks.length} AI picks {expanded ? "▾" : "▸"}
              </span>
            )}

            {isFinished && (
              <span class="pw-status-badge pw-status-finished">FT</span>
            )}
            {isLive && (
              <span class="pw-status-badge pw-status-live">LIVE</span>
            )}
            {canPredict && !isLocked && (
              <button
                class="pw-lock-btn pw-lock-btn-active"
                onClick={(e) => {
                  e.stopPropagation();
                  onLock();
                }}
              >
                Lock In
              </button>
            )}
            {canPredict && isLocked && (
              <span class="pw-lock-btn pw-lock-btn-locked">✓ Locked</span>
            )}
            {!isFinished && !isLive && !canPredict && (
              <span class="pw-lock-btn pw-lock-btn-disabled">🔒</span>
            )}
          </div>
        </div>
      </div>

      {/* Expanded: pundit predictions */}
      {expanded && punditPicks.length > 0 && (
        <div class="pw-pundits-panel">
          {punditPicks.map((pp) => {
            const info = PUNDIT_INFO[pp.pundit_id];
            if (!info) return null;
            return (
              <div class="pw-pundit-card" key={pp.id}>
                <div class="pw-pundit-top">
                  <div class="pw-pundit-avatar" style={`background: ${info.color}20; border-color: ${info.color}40;`}>
                    <span class="pw-pundit-emoji-lg">{info.emoji}</span>
                  </div>
                  <div class="pw-pundit-info">
                    <div class="pw-pundit-name-row">
                      <span class="pw-pundit-name" style={`color: ${info.color};`}>
                        {info.name}
                      </span>
                    </div>
                    <div class="pw-pundit-score-pill">
                      {pp.home_score} - {pp.away_score}
                    </div>
                  </div>
                </div>
                {pp.reasoning && (
                  <div class="pw-pundit-reasoning">"{pp.reasoning}"</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// --- Leaderboard Tab ---
function LeaderboardView({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div>
      <div class="pw-header">
        <div class="pw-header-title">🏆 Leaderboard</div>
      </div>
      <div class="pw-body">
        {entries.length === 0 ? (
          <div class="pw-loading">No entries yet</div>
        ) : (
          entries.map((e, i) => {
            const rankClass =
              i === 0
                ? "pw-lb-rank-1"
                : i === 1
                  ? "pw-lb-rank-2"
                  : i === 2
                    ? "pw-lb-rank-3"
                    : "pw-lb-rank-default";
            return (
              <div class="pw-lb-row" key={e.id}>
                <div class={`pw-lb-rank ${rankClass}`}>{i + 1}</div>
                <div class="pw-lb-name">{e.display_name || "Anonymous"}</div>
                <div class="pw-lb-stats">
                  <div class="pw-lb-points">{e.total_points} pts</div>
                  <div class="pw-lb-detail">
                    {e.exact_scores} exact · {e.correct_results} correct
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// --- Main Widget ---
export function Widget({ config }: { config: WidgetConfig }) {
  const [tab, setTab] = useState<Tab>("predict");
  const [gw, setGW] = useState<number | null>(null);
  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [punditPreds, setPunditPreds] = useState<
    (PunditPrediction & { fixture: Fixture })[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [scores, setScores] = useState<Record<number, [number, number]>>({});
  const [locked, setLocked] = useState<Set<number>>(new Set());

  const showLeaderboard = config.showLeaderboard !== false;
  const showPundits = config.showPundits !== false;

  useEffect(() => {
    getCurrentGameweek().then((g) => setGW(g));
  }, []);

  useEffect(() => {
    if (gw == null) return;
    setLoading(true);
    Promise.all([
      getFixtures(gw),
      showLeaderboard ? getLeaderboard() : Promise.resolve([]),
      showPundits ? getPunditPredictions(gw) : Promise.resolve([]),
    ]).then(([fx, lb, pp]) => {
      setFixtures(fx);
      setLeaderboard(lb);
      setPunditPreds(pp);

      // Init scores
      const init: Record<number, [number, number]> = {};
      for (const f of fx) {
        if (f.status === "finished" && f.home_goals != null) {
          init[f.id] = [f.home_goals, f.away_goals!];
        } else {
          init[f.id] = [1, 1];
        }
      }
      setScores(init);
      setLocked(new Set());
      setLoading(false);
    });
  }, [gw, showLeaderboard, showPundits]);

  const handleAdjust = useCallback(
    (fid: number, side: 0 | 1, dir: 1 | -1) => {
      setScores((prev) => {
        const cur = prev[fid] || [1, 1];
        const copy: [number, number] = [...cur];
        copy[side] = Math.max(0, copy[side] + dir);
        return { ...prev, [fid]: copy };
      });
    },
    []
  );

  const handleLock = useCallback((fid: number) => {
    setLocked((prev) => new Set([...prev, fid]));
  }, []);

  const handleGWChange = useCallback((newGW: number) => {
    setGW(Math.max(1, Math.min(38, newGW)));
  }, []);

  const style = config.accent
    ? `--pw-accent: ${config.accent}; --pw-accent-dim: ${config.accent}15; --pw-accent-glow: ${config.accent}30;`
    : "";

  const availableTabs: { id: Tab; label: string }[] = [
    { id: "predict", label: "⚽ Predict" },
  ];
  if (showLeaderboard)
    availableTabs.push({ id: "leaderboard", label: "🏆 Leaderboard" });

  return (
    <div class="pw-root" style={style}>
      <div class="pw-card">
        {/* Tabs */}
        {availableTabs.length > 1 && (
          <div class="pw-tabs-wrap">
            <div class="pw-tabs">
              {availableTabs.map((t) => (
                <button
                  key={t.id}
                  class={`pw-tab ${tab === t.id ? "pw-tab-active" : ""}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <Spinner />
        ) : (
          <>
            {tab === "predict" && gw != null && (
              <div>
                {/* GW Header */}
                <div class="pw-header">
                  <div class="pw-header-title">
                    <span class="pw-gw-title">Gameweek {gw}</span>
                  </div>
                  <div class="pw-gw-nav">
                    <button
                      class="pw-gw-btn"
                      disabled={gw <= 1}
                      onClick={() => handleGWChange(gw - 1)}
                    >
                      ‹
                    </button>
                    <span class="pw-gw-label">GW{gw}</span>
                    <button
                      class="pw-gw-btn"
                      disabled={gw >= 38}
                      onClick={() => handleGWChange(gw + 1)}
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Match cards */}
                <div class="pw-matches">
                  {fixtures.length === 0 ? (
                    <div class="pw-loading">No fixtures for this gameweek</div>
                  ) : (
                    fixtures.map((f) => (
                      <MatchCard
                        key={f.id}
                        fixture={f}
                        punditPicks={punditPreds.filter(
                          (p) => p.fixture_id === f.id
                        )}
                        scores={scores[f.id] || [1, 1]}
                        isLocked={locked.has(f.id)}
                        onAdjust={(side, dir) => handleAdjust(f.id, side, dir)}
                        onLock={() => handleLock(f.id)}
                      />
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === "leaderboard" && (
              <LeaderboardView entries={leaderboard} />
            )}
          </>
        )}

        <div class="pw-footer">
          Powered by{" "}
          <a
            href="https://predicts-app.vercel.app"
            target="_blank"
            rel="noopener"
          >
            Predicts
          </a>
        </div>
      </div>
    </div>
  );
}
