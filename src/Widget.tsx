import { useState, useEffect, useCallback } from "preact/hooks";
import type { Fixture, LeaderboardEntry, Pundit, PunditPrediction } from "./supabase";
import {
  getCurrentGameweek,
  getFixtures,
  getLeaderboard,
  getPundits,
  getPunditPredictions,
} from "./supabase";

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
  const h = d.getUTCHours().toString().padStart(2, "0");
  const m = d.getUTCMinutes().toString().padStart(2, "0");
  return `${days[d.getUTCDay()]} ${d.getUTCDate()}/${d.getUTCMonth() + 1} · ${h}:${m}`;
}

function Spinner() {
  return (
    <div class="pw-loading">
      <div class="pw-spinner" />
      Loading...
    </div>
  );
}

// --- Predict Tab ---
function PredictView({
  fixtures,
  gw,
  onGWChange,
}: {
  fixtures: Fixture[];
  gw: number;
  onGWChange: (gw: number) => void;
}) {
  const [scores, setScores] = useState<Record<number, [number, number]>>({});
  const [locked, setLocked] = useState<Set<number>>(new Set());

  // Reset scores when fixtures change
  useEffect(() => {
    const init: Record<number, [number, number]> = {};
    for (const f of fixtures) {
      if (f.status === "finished" && f.home_goals != null && f.away_goals != null) {
        init[f.id] = [f.home_goals, f.away_goals];
      } else {
        init[f.id] = [1, 1];
      }
    }
    setScores(init);
    setLocked(new Set());
  }, [fixtures]);

  const adjust = (fid: number, side: 0 | 1, dir: 1 | -1) => {
    setScores((prev) => {
      const cur = prev[fid] || [1, 1];
      const copy: [number, number] = [...cur];
      copy[side] = Math.max(0, copy[side] + dir);
      return { ...prev, [fid]: copy };
    });
  };

  const canPredict = (f: Fixture) =>
    f.status === "scheduled" && new Date(f.kickoff) > new Date();

  return (
    <div>
      <div class="pw-header">
        <div class="pw-header-title">⚽ Predictions</div>
        <div class="pw-gw-nav">
          <button
            class="pw-gw-btn"
            disabled={gw <= 1}
            onClick={() => onGWChange(gw - 1)}
          >
            ‹
          </button>
          <span class="pw-gw-label">GW{gw}</span>
          <button
            class="pw-gw-btn"
            disabled={gw >= 38}
            onClick={() => onGWChange(gw + 1)}
          >
            ›
          </button>
        </div>
      </div>
      <div class="pw-body">
        {fixtures.length === 0 ? (
          <div class="pw-loading">No fixtures for this gameweek</div>
        ) : (
          fixtures.map((f) => {
            const s = scores[f.id] || [0, 0];
            const isFinished = f.status === "finished";
            const isLive = f.status === "live";
            const predictable = canPredict(f);
            const isLocked = locked.has(f.id);

            return (
              <div class="pw-fixture" key={f.id}>
                <div class="pw-fixture-teams">
                  <div class="pw-fixture-team">
                    {f.home_team} v {f.away_team}
                  </div>
                  <div class="pw-fixture-meta">{formatKickoff(f.kickoff)}</div>
                </div>

                <div class="pw-fixture-score">
                  {predictable && !isLocked && (
                    <div class="pw-score-controls">
                      <button class="pw-score-btn" onClick={() => adjust(f.id, 0, 1)}>+</button>
                      <button class="pw-score-btn" onClick={() => adjust(f.id, 0, -1)}>−</button>
                    </div>
                  )}
                  <div
                    class={`pw-score-box ${isFinished ? "pw-score-box-result" : "pw-score-box-input"}`}
                  >
                    {s[0]}
                  </div>
                  <span class="pw-score-dash">-</span>
                  <div
                    class={`pw-score-box ${isFinished ? "pw-score-box-result" : "pw-score-box-input"}`}
                  >
                    {s[1]}
                  </div>
                  {predictable && !isLocked && (
                    <div class="pw-score-controls">
                      <button class="pw-score-btn" onClick={() => adjust(f.id, 1, 1)}>+</button>
                      <button class="pw-score-btn" onClick={() => adjust(f.id, 1, -1)}>−</button>
                    </div>
                  )}
                </div>

                {isFinished && (
                  <span class="pw-fixture-status pw-status-finished">FT</span>
                )}
                {isLive && (
                  <span class="pw-fixture-status pw-status-live">LIVE</span>
                )}
                {predictable && !isLocked && (
                  <button
                    class="pw-lock-btn pw-lock-btn-active"
                    onClick={() => setLocked((prev) => new Set([...prev, f.id]))}
                  >
                    Lock In
                  </button>
                )}
                {predictable && isLocked && (
                  <span class="pw-lock-btn pw-lock-btn-locked">✓ Locked</span>
                )}
                {!isFinished && !isLive && !predictable && (
                  <span class="pw-lock-btn pw-lock-btn-disabled">🔒</span>
                )}
              </div>
            );
          })
        )}
      </div>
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
                <div class="pw-lb-name">
                  {e.display_name || "Anonymous"}
                </div>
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

// --- Pundits Tab ---
function PunditsView({
  pundits,
  predictions,
  fixtures,
}: {
  pundits: Pundit[];
  predictions: (PunditPrediction & { fixture: Fixture })[];
  fixtures: Fixture[];
}) {
  return (
    <div>
      <div class="pw-header">
        <div class="pw-header-title">🤖 AI Predictions</div>
      </div>
      <div class="pw-body">
        {pundits.length === 0 ? (
          <div class="pw-loading">No pundits available</div>
        ) : (
          pundits.map((p) => {
            const picks = predictions.filter((pr) => pr.pundit_id === p.id);
            if (picks.length === 0) return null;
            return (
              <div class="pw-pundit-row" key={p.id}>
                <div class="pw-pundit-header">
                  <span class="pw-pundit-emoji">{p.emoji || "🤖"}</span>
                  <span class="pw-pundit-name">{p.name}</span>
                </div>
                <div class="pw-pundit-picks">
                  {picks.map((pk) => (
                    <span class="pw-pundit-pick" key={pk.id}>
                      {pk.fixture?.home_team?.slice(0, 3).toUpperCase()}{" "}
                      {pk.home_score}-{pk.away_score}{" "}
                      {pk.fixture?.away_team?.slice(0, 3).toUpperCase()}
                    </span>
                  ))}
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
  const [pundits, setPundits] = useState<Pundit[]>([]);
  const [punditPreds, setPunditPreds] = useState<
    (PunditPrediction & { fixture: Fixture })[]
  >([]);
  const [loading, setLoading] = useState(true);

  const showLeaderboard = config.showLeaderboard !== false;
  const showPundits = config.showPundits !== false;

  // Load current GW on mount
  useEffect(() => {
    getCurrentGameweek().then((g) => setGW(g));
  }, []);

  // Load data when GW changes
  useEffect(() => {
    if (gw == null) return;
    setLoading(true);
    Promise.all([
      getFixtures(gw),
      showLeaderboard ? getLeaderboard() : Promise.resolve([]),
      showPundits ? getPundits() : Promise.resolve([]),
      showPundits ? getPunditPredictions(gw) : Promise.resolve([]),
    ]).then(([fx, lb, pn, pp]) => {
      setFixtures(fx);
      setLeaderboard(lb);
      setPundits(pn);
      setPunditPreds(pp);
      setLoading(false);
    });
  }, [gw, showLeaderboard, showPundits]);

  const handleGWChange = useCallback((newGW: number) => {
    setGW(Math.max(1, Math.min(38, newGW)));
  }, []);

  // Apply custom accent
  const style = config.accent
    ? `--pw-accent: ${config.accent}; --pw-accent-light: ${config.accent}14;`
    : "";

  const availableTabs: { id: Tab; label: string }[] = [
    { id: "predict", label: "Predict" },
  ];
  if (showLeaderboard) availableTabs.push({ id: "leaderboard", label: "Leaderboard" });
  if (showPundits) availableTabs.push({ id: "pundits", label: "AI Picks" });

  return (
    <div class="pw-root" style={style}>
      <div class="pw-card">
        {availableTabs.length > 1 && (
          <div style={{ padding: "12px 20px 0" }}>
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
              <PredictView fixtures={fixtures} gw={gw} onGWChange={handleGWChange} />
            )}
            {tab === "leaderboard" && <LeaderboardView entries={leaderboard} />}
            {tab === "pundits" && (
              <PunditsView
                pundits={pundits}
                predictions={punditPreds}
                fixtures={fixtures}
              />
            )}
          </>
        )}

        <div class="pw-footer">
          Powered by <a href="https://predicts-app.vercel.app" target="_blank" rel="noopener">Predicts</a>
        </div>
      </div>
    </div>
  );
}
