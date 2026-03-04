// All styles inlined — no external CSS needed
export const css = `
.pw-root {
  --pw-bg: #ffffff;
  --pw-surface: #f8f8fa;
  --pw-border: #e5e7eb;
  --pw-text: #111827;
  --pw-text-secondary: #6b7280;
  --pw-text-muted: #9ca3af;
  --pw-accent: #6C5CE7;
  --pw-accent-light: rgba(108, 92, 231, 0.08);
  --pw-green: #10b981;
  --pw-green-light: rgba(16, 185, 129, 0.08);
  --pw-gold: #f59e0b;
  --pw-gold-light: rgba(245, 158, 11, 0.08);
  --pw-red: #ef4444;
  --pw-red-light: rgba(239, 68, 68, 0.06);
  --pw-radius: 12px;
  --pw-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, sans-serif;

  font-family: var(--pw-font);
  color: var(--pw-text);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.pw-root * { box-sizing: border-box; margin: 0; padding: 0; }

.pw-card {
  background: var(--pw-bg);
  border: 1px solid var(--pw-border);
  border-radius: var(--pw-radius);
  overflow: hidden;
}

.pw-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--pw-border);
  background: var(--pw-surface);
}

.pw-header-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--pw-text);
  display: flex;
  align-items: center;
  gap: 8px;
}

.pw-tabs {
  display: flex;
  gap: 2px;
  padding: 4px;
  background: var(--pw-surface);
  border-radius: 8px;
}

.pw-tab {
  padding: 6px 14px;
  border: none;
  background: transparent;
  color: var(--pw-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.15s;
  font-family: var(--pw-font);
}

.pw-tab:hover { color: var(--pw-text-secondary); }
.pw-tab-active {
  background: var(--pw-bg);
  color: var(--pw-text);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.pw-body { padding: 0; }

/* Fixture row */
.pw-fixture {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid var(--pw-border);
  transition: background 0.1s;
}
.pw-fixture:last-child { border-bottom: none; }
.pw-fixture:hover { background: var(--pw-surface); }

.pw-fixture-teams {
  flex: 1;
  min-width: 0;
}

.pw-fixture-team {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pw-fixture-meta {
  font-size: 11px;
  color: var(--pw-text-muted);
  margin-top: 2px;
}

.pw-fixture-score {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
}

.pw-score-box {
  width: 32px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.pw-score-box-result {
  background: var(--pw-surface);
  color: var(--pw-text);
}

.pw-score-box-input {
  background: var(--pw-bg);
  border: 1.5px solid var(--pw-border);
  color: var(--pw-text);
}

.pw-score-dash {
  font-size: 12px;
  color: var(--pw-text-muted);
  font-weight: 500;
}

.pw-fixture-status {
  margin-left: 12px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 6px;
}

.pw-status-finished { background: var(--pw-green-light); color: var(--pw-green); }
.pw-status-live { background: var(--pw-red-light); color: var(--pw-red); }
.pw-status-scheduled { background: var(--pw-surface); color: var(--pw-text-muted); }

/* Score controls */
.pw-score-controls {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pw-score-btn {
  width: 20px;
  height: 16px;
  border: 1px solid var(--pw-border);
  background: var(--pw-bg);
  color: var(--pw-text-muted);
  font-size: 10px;
  cursor: pointer;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--pw-font);
  transition: all 0.1s;
}
.pw-score-btn:hover {
  background: var(--pw-accent);
  color: white;
  border-color: var(--pw-accent);
}

.pw-lock-btn {
  margin-left: 10px;
  padding: 6px 14px;
  border: none;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s;
  font-family: var(--pw-font);
}

.pw-lock-btn-active {
  background: var(--pw-accent);
  color: white;
}
.pw-lock-btn-active:hover { opacity: 0.9; }

.pw-lock-btn-locked {
  background: var(--pw-accent-light);
  color: var(--pw-accent);
  cursor: default;
}

.pw-lock-btn-disabled {
  background: var(--pw-surface);
  color: var(--pw-text-muted);
  cursor: default;
}

/* Leaderboard */
.pw-lb-row {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  border-bottom: 1px solid var(--pw-border);
  gap: 12px;
}
.pw-lb-row:last-child { border-bottom: none; }

.pw-lb-rank {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}

.pw-lb-rank-1 { background: var(--pw-gold-light); color: var(--pw-gold); }
.pw-lb-rank-2 { background: var(--pw-surface); color: var(--pw-text-secondary); }
.pw-lb-rank-3 { background: var(--pw-surface); color: var(--pw-text-secondary); }
.pw-lb-rank-default { background: var(--pw-surface); color: var(--pw-text-muted); }

.pw-lb-name {
  flex: 1;
  font-size: 13px;
  font-weight: 600;
}

.pw-lb-stats {
  text-align: right;
}

.pw-lb-points {
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.pw-lb-detail {
  font-size: 10px;
  color: var(--pw-text-muted);
}

/* Pundit predictions */
.pw-pundit-row {
  padding: 14px 20px;
  border-bottom: 1px solid var(--pw-border);
}
.pw-pundit-row:last-child { border-bottom: none; }

.pw-pundit-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.pw-pundit-emoji {
  font-size: 18px;
}

.pw-pundit-name {
  font-size: 13px;
  font-weight: 700;
}

.pw-pundit-picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pw-pundit-pick {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--pw-surface);
  color: var(--pw-text-secondary);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

/* GW nav */
.pw-gw-nav {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pw-gw-btn {
  width: 28px;
  height: 28px;
  border: 1px solid var(--pw-border);
  background: var(--pw-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  color: var(--pw-text-secondary);
  font-family: var(--pw-font);
  transition: all 0.1s;
}
.pw-gw-btn:hover { background: var(--pw-surface); }
.pw-gw-btn:disabled { opacity: 0.3; cursor: default; }

.pw-gw-label {
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

/* Branding */
.pw-footer {
  padding: 10px 20px;
  text-align: center;
  font-size: 10px;
  color: var(--pw-text-muted);
  border-top: 1px solid var(--pw-border);
  background: var(--pw-surface);
}

.pw-footer a {
  color: var(--pw-accent);
  text-decoration: none;
  font-weight: 600;
}

/* Loading */
.pw-loading {
  padding: 40px 20px;
  text-align: center;
  color: var(--pw-text-muted);
  font-size: 13px;
}

@keyframes pw-spin {
  to { transform: rotate(360deg); }
}

.pw-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--pw-border);
  border-top-color: var(--pw-accent);
  border-radius: 50%;
  animation: pw-spin 0.6s linear infinite;
  margin: 0 auto 8px;
}
`;
