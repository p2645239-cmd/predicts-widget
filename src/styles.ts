export const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Bebas+Neue&family=JetBrains+Mono:wght@400;700&display=swap');

.pw-root {
  --pw-bg: #0D0D0D;
  --pw-surface: #1A1A1A;
  --pw-surface2: #222222;
  --pw-surface3: #2A2A2A;
  --pw-border: rgba(255, 255, 255, 0.04);
  --pw-border2: rgba(255, 255, 255, 0.08);
  --pw-text: #F1F5F9;
  --pw-text-dim: #8B9DB5;
  --pw-text-muted: #4B5C6F;
  --pw-accent: #6C5CE7;
  --pw-accent-dim: rgba(108, 92, 231, 0.08);
  --pw-accent-glow: rgba(108, 92, 231, 0.19);
  --pw-green: #34D399;
  --pw-green-dim: rgba(52, 211, 153, 0.09);
  --pw-gold: #F59E0B;
  --pw-gold-dim: rgba(245, 158, 11, 0.09);
  --pw-red: #F87171;
  --pw-red-dim: rgba(248, 113, 113, 0.09);
  --pw-font: 'DM Sans', 'Inter', system-ui, sans-serif;
  --pw-font-mono: 'JetBrains Mono', monospace;
  --pw-font-heading: 'Bebas Neue', sans-serif;

  font-family: var(--pw-font);
  color: var(--pw-text);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.pw-root * { box-sizing: border-box; margin: 0; padding: 0; }

/* Card shell */
.pw-card {
  background: var(--pw-bg);
  border: 1px solid var(--pw-border2);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}

/* Tabs */
.pw-tabs-wrap { padding: 16px 16px 0; background: var(--pw-bg); }
.pw-tabs {
  display: flex; gap: 2px; padding: 3px;
  background: var(--pw-surface); border-radius: 12px;
}
.pw-tab {
  flex: 1; padding: 8px 14px; border: none; background: transparent;
  color: var(--pw-text-muted); font-size: 12px; font-weight: 600;
  cursor: pointer; border-radius: 10px; transition: all 0.2s;
  font-family: var(--pw-font);
}
.pw-tab:hover { color: var(--pw-text-dim); }
.pw-tab-active {
  background: var(--pw-surface2); color: var(--pw-text);
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
}

/* Header */
.pw-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; border-bottom: 1px solid var(--pw-border);
}
.pw-header-title { font-size: 14px; font-weight: 700; color: var(--pw-text); }
.pw-gw-title { font-family: var(--pw-font-heading); font-size: 22px; letter-spacing: 0.04em; }
.pw-gw-nav { display: flex; align-items: center; gap: 10px; }
.pw-gw-btn {
  width: 30px; height: 30px; border: 1px solid var(--pw-border2);
  background: var(--pw-surface2); border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 16px; color: var(--pw-text-dim);
  font-family: var(--pw-font); transition: all 0.15s;
}
.pw-gw-btn:hover { background: var(--pw-surface3); color: var(--pw-text); }
.pw-gw-btn:disabled { opacity: 0.3; cursor: default; }
.pw-gw-label {
  font-family: var(--pw-font-heading); font-size: 18px;
  letter-spacing: 0.05em; color: var(--pw-text);
}

/* Match cards container */
.pw-matches { padding: 8px; display: flex; flex-direction: column; gap: 8px; }

/* --- Match Card (Predicts app replica) --- */
.pw-match-card {
  background: var(--pw-surface);
  border: 1px solid var(--pw-border2);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.2s;
}
.pw-match-card:hover {
  border-color: rgba(255,255,255,0.12);
}

.pw-match-main {
  padding: 20px;
}
.pw-match-main-expanded {
  border-bottom: 1px solid var(--pw-border);
}

/* Content: Home — Score — Away */
.pw-match-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Team badge */
.pw-team {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 72px;
  flex-shrink: 0;
}
.pw-team-crest {
  width: 44px;
  height: 44px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
}
.pw-team-name {
  font-size: 11px;
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
  color: var(--pw-text);
  letter-spacing: -0.01em;
}

/* Score area */
.pw-match-score-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.pw-ft-label {
  font-family: var(--pw-font-mono);
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--pw-text-muted);
  margin-bottom: 2px;
}

.pw-ft-scores {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pw-predict-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.pw-score-box {
  width: 42px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--pw-font-mono);
  font-size: 24px;
  font-weight: 700;
}
.pw-score-box-result {
  background: var(--pw-surface2);
  color: var(--pw-text);
  border: 1px solid var(--pw-border2);
}
.pw-score-box-input {
  background: var(--pw-surface2);
  border: 1px solid var(--pw-border2);
  color: var(--pw-text);
}
.pw-score-box-locked {
  background: var(--pw-accent-dim);
  border: 1px solid var(--pw-accent-glow);
  color: var(--pw-text-dim);
}
.pw-score-dash {
  font-size: 13px;
  color: var(--pw-text-muted);
  font-weight: 500;
  padding: 0 4px;
}

/* +/- buttons */
.pw-score-controls { display: flex; flex-direction: column; gap: 3px; }
.pw-score-btn {
  width: 28px; height: 28px;
  border: 1px solid var(--pw-border2);
  background: var(--pw-surface3);
  color: var(--pw-text);
  font-size: 16px; font-weight: 500;
  cursor: pointer; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--pw-font);
  transition: all 0.15s;
}
.pw-score-btn:hover {
  background: var(--pw-accent); color: white;
  border-color: var(--pw-accent);
  box-shadow: 0 0 12px var(--pw-accent-dim);
}
.pw-score-btn:active { transform: scale(0.9); }

/* Match footer */
.pw-match-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  gap: 8px;
}

.pw-kickoff {
  font-family: var(--pw-font-mono);
  font-size: 10px;
  color: var(--pw-text-muted);
  background: var(--pw-surface2);
  padding: 4px 10px;
  border-radius: 8px;
}

.pw-match-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pw-ai-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--pw-text-dim);
  background: var(--pw-surface2);
  padding: 4px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
}
.pw-ai-badge:hover {
  background: var(--pw-surface3);
  color: var(--pw-text);
}

.pw-status-badge {
  font-family: var(--pw-font-mono);
  font-size: 9px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.06em;
  padding: 4px 10px; border-radius: 8px;
}
.pw-status-finished { background: var(--pw-green-dim); color: var(--pw-green); }
.pw-status-live { background: var(--pw-red-dim); color: var(--pw-red); }

/* Lock buttons */
.pw-lock-btn {
  padding: 7px 16px; border: none; border-radius: 12px;
  font-size: 11px; font-weight: 700; cursor: pointer;
  transition: all 0.2s; font-family: var(--pw-font);
}
.pw-lock-btn-active {
  background: var(--pw-text); color: var(--pw-bg);
  box-shadow: 0 2px 12px rgba(0,0,0,0.4);
}
.pw-lock-btn-active:hover { opacity: 0.9; }
.pw-lock-btn-locked {
  background: var(--pw-accent-dim); color: var(--pw-accent);
  border: 1px solid var(--pw-accent-glow); cursor: default;
}
.pw-lock-btn-disabled {
  background: var(--pw-surface2); color: var(--pw-text-muted);
  cursor: default;
}

/* --- Pundit predictions panel --- */
.pw-pundits-panel {
  padding: 4px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--pw-bg);
}

.pw-pundit-card {
  background: var(--pw-surface);
  border: 1px solid var(--pw-border);
  border-radius: 14px;
  padding: 14px 16px;
  transition: all 0.15s;
}
.pw-pundit-card:hover {
  border-color: var(--pw-border2);
}

.pw-pundit-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pw-pundit-avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1.5px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pw-pundit-emoji-lg { font-size: 20px; }

.pw-pundit-info {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pw-pundit-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pw-pundit-name {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.pw-pundit-score-pill {
  font-family: var(--pw-font-mono);
  font-size: 14px;
  font-weight: 700;
  background: var(--pw-surface2);
  border: 1px solid var(--pw-border2);
  padding: 4px 14px;
  border-radius: 10px;
  color: var(--pw-text);
}

.pw-pundit-reasoning {
  font-size: 12px;
  color: var(--pw-text-dim);
  line-height: 1.55;
  margin-top: 10px;
  padding-left: 52px;
  font-style: italic;
}

/* Leaderboard */
.pw-lb-row {
  display: flex; align-items: center;
  padding: 14px 20px; border-bottom: 1px solid var(--pw-border);
  gap: 14px; transition: background 0.15s;
}
.pw-lb-row:last-child { border-bottom: none; }
.pw-lb-row:hover { background: var(--pw-surface); }
.pw-lb-rank {
  width: 32px; height: 32px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--pw-font-mono); font-size: 13px; font-weight: 700; flex-shrink: 0;
}
.pw-lb-rank-1 { background: var(--pw-gold-dim); color: var(--pw-gold); }
.pw-lb-rank-2 { background: var(--pw-surface2); color: #94A3B8; }
.pw-lb-rank-3 { background: var(--pw-surface2); color: #D97706; }
.pw-lb-rank-default { background: var(--pw-surface2); color: var(--pw-text-muted); }
.pw-lb-name { flex: 1; font-size: 13px; font-weight: 600; color: var(--pw-text); }
.pw-lb-stats { text-align: right; }
.pw-lb-points {
  font-family: var(--pw-font-mono); font-size: 16px; font-weight: 700;
  color: var(--pw-text);
}
.pw-lb-detail { font-family: var(--pw-font-mono); font-size: 10px; color: var(--pw-text-muted); }

/* Loading */
.pw-loading {
  padding: 48px 20px; text-align: center;
  color: var(--pw-text-muted); font-size: 13px;
}
@keyframes pw-spin { to { transform: rotate(360deg); } }
.pw-spinner {
  width: 20px; height: 20px;
  border: 2px solid var(--pw-surface3); border-top-color: var(--pw-accent);
  border-radius: 50%; animation: pw-spin 0.6s linear infinite;
  margin: 0 auto 10px;
}

/* Footer */
.pw-footer {
  padding: 12px 20px; text-align: center;
  font-size: 10px; color: var(--pw-text-muted);
  border-top: 1px solid var(--pw-border);
  background: var(--pw-surface); letter-spacing: 0.02em;
}
.pw-footer a { color: var(--pw-accent); text-decoration: none; font-weight: 700; }
.pw-footer a:hover { text-decoration: underline; }

.pw-body { padding: 0; }
`;
