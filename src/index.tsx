import { render } from "preact";
import { Widget } from "./Widget";
import { css } from "./styles";

// Inject styles
function injectStyles() {
  if (document.getElementById("predicts-widget-styles")) return;
  const style = document.createElement("style");
  style.id = "predicts-widget-styles";
  style.textContent = css;
  document.head.appendChild(style);
}

// Auto-init: find all elements with data-predicts-widget
function autoInit() {
  injectStyles();

  const containers = document.querySelectorAll("[data-predicts-widget]");
  containers.forEach((el) => {
    if ((el as any).__predictsInit) return;
    (el as any).__predictsInit = true;

    const config = {
      theme: (el.getAttribute("data-theme") as "light" | "dark") || "light",
      accent: el.getAttribute("data-accent") || undefined,
      showPundits: el.getAttribute("data-show-pundits") !== "false",
      showLeaderboard: el.getAttribute("data-show-leaderboard") !== "false",
      partnerId: el.getAttribute("data-partner-id") || undefined,
    };

    render(<Widget config={config} />, el);
  });
}

// Expose global API
(window as any).PredictsWidget = {
  init: autoInit,
  render: (
    container: HTMLElement,
    config: {
      theme?: "light" | "dark";
      accent?: string;
      showPundits?: boolean;
      showLeaderboard?: boolean;
      partnerId?: string;
    } = {}
  ) => {
    injectStyles();
    render(<Widget config={config} />, container);
  },
};

// Auto-init on DOMContentLoaded or immediately if already loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", autoInit);
} else {
  autoInit();
}
