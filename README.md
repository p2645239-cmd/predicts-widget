# Predicts Widget

Embeddable Premier League predictions widget. Drop it into any website with a single `<script>` tag. Live fixtures, score predictions, AI pundit picks, and leaderboard — all powered by the [Predicts](https://predicts-app.vercel.app) platform.

![Widget preview](https://img.shields.io/badge/bundle-55KB_gzip-green) ![No dependencies required](https://img.shields.io/badge/deps-zero_for_host-blue)

---

## Quick Start

### 1. Add the script tag

```html
<script src="https://unpkg.com/predicts-widget@latest/dist/predicts-widget.iife.js"></script>
```

Or self-host — copy `dist/predicts-widget.iife.js` to your server.

### 2. Add a container element

```html
<div data-predicts-widget></div>
```

That's it. The widget auto-initialises on page load.

---

## Configuration

Configure via `data-*` attributes on the container:

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `data-predicts-widget` | — | — | **Required.** Marks the element as a widget container. |
| `data-accent` | CSS color | `#6C5CE7` | Primary accent color (buttons, active states). |
| `data-theme` | `light` \| `dark` | `light` | Color theme (dark theme coming soon). |
| `data-show-pundits` | `true` \| `false` | `true` | Show the AI Predictions tab. |
| `data-show-leaderboard` | `true` \| `false` | `true` | Show the Leaderboard tab. |
| `data-partner-id` | string | — | Your partner ID (for analytics & scoped leaderboards). |

### Example: Custom accent, no leaderboard

```html
<div
  data-predicts-widget
  data-accent="#e63946"
  data-show-leaderboard="false"
></div>
```

### Example: Minimal — predictions only

```html
<div
  data-predicts-widget
  data-show-pundits="false"
  data-show-leaderboard="false"
></div>
```

---

## JavaScript API

For more control, use the JS API instead of (or alongside) auto-init:

```html
<div id="my-widget"></div>

<script src="dist/predicts-widget.iife.js"></script>
<script>
  PredictsWidget.render(document.getElementById('my-widget'), {
    accent: '#10b981',
    showPundits: true,
    showLeaderboard: true,
    partnerId: 'my-site-123',
  });
</script>
```

### `PredictsWidget.init()`

Re-scans the DOM for any `[data-predicts-widget]` elements that haven't been initialised yet. Useful for SPAs that add elements dynamically.

### `PredictsWidget.render(container, config)`

Renders the widget into a specific container with explicit config.

---

## Demo

Open `demo/index.html` in a browser to see the widget embedded in a fake sports blog.

```bash
# Clone the repo
git clone https://github.com/p2645239-cmd/predicts-widget.git
cd predicts-widget

# Install & build
npm install
npm run build

# Open the demo
open demo/index.html
# or
npx serve .
```

The demo shows two variants:
1. **Sidebar embed** — widget in a blog sidebar with default purple accent
2. **Full-width embed** — red accent, AI picks disabled

---

## Embedding into your site

### Static HTML site

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Sports Site</title>
</head>
<body>
  <h1>Match Day Predictions</h1>

  <!-- Widget container -->
  <div data-predicts-widget data-accent="#your-brand-color"></div>

  <!-- Widget script (place before </body>) -->
  <script src="dist/predicts-widget.iife.js"></script>
</body>
</html>
```

### React / Next.js

```tsx
import { useEffect, useRef } from 'react';

export function PredictsEmbed({ accent = '#6C5CE7' }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load script if not already loaded
    if (!(window as any).PredictsWidget) {
      const script = document.createElement('script');
      script.src = '/predicts-widget.iife.js'; // or CDN URL
      script.onload = () => {
        (window as any).PredictsWidget.render(ref.current!, { accent });
      };
      document.body.appendChild(script);
    } else {
      (window as any).PredictsWidget.render(ref.current!, { accent });
    }
  }, [accent]);

  return <div ref={ref} />;
}
```

### WordPress

Add to any post or page via Custom HTML block:

```html
<div data-predicts-widget data-accent="#e63946"></div>
<script src="https://your-cdn.com/predicts-widget.iife.js"></script>
```

### Webflow / Squarespace / Wix

Use the "Embed Code" or "Custom Code" component and paste the same HTML + script tag.

---

## Styling / Theming

The widget uses CSS custom properties scoped under `.pw-root`. Override any variable to match your site:

```css
.pw-root {
  --pw-bg: #1a1a2e;           /* Card background */
  --pw-surface: #16213e;       /* Header/footer background */
  --pw-border: #2a2a4a;        /* Border color */
  --pw-text: #ffffff;           /* Primary text */
  --pw-text-secondary: #a0a0b0;
  --pw-text-muted: #666680;
  --pw-accent: #e63946;         /* Buttons, active tab */
  --pw-radius: 16px;            /* Card border radius */
  --pw-font: 'Inter', sans-serif;
}
```

### Width

The widget fills 100% of its container width. Control the size by setting width on the parent:

```html
<div style="max-width: 400px;">
  <div data-predicts-widget></div>
</div>
```

---

## What's included

| Tab | Description |
|-----|-------------|
| **Predict** | Current GW fixtures with score pickers. Lock in predictions. Navigate between gameweeks. |
| **Leaderboard** | Top 10 players ranked by points (3pts exact score, 1pt correct result). |
| **AI Picks** | Predictions from 5 AI pundits, each with distinct strategies and tracked accuracy. |

---

## Technical Details

- **Bundle size:** ~55KB gzipped (Preact + Supabase client)
- **Zero host dependencies:** self-contained IIFE, no React/framework required
- **Data source:** Supabase (real-time Premier League fixtures via football-data.org)
- **Auto-updates:** Results pulled automatically when matches finish
- **Responsive:** Works from 300px to full-width

---

## Build from source

```bash
npm install
npm run build    # → dist/predicts-widget.iife.js
npm run dev      # Dev server with hot reload
```

---

## Roadmap

- [ ] Dark theme
- [ ] Partner-scoped leaderboards (multi-tenant)
- [ ] User auth via widget (sign up / sign in)
- [ ] Prediction submission to backend
- [ ] Webhook notifications for partner sites
- [ ] npm package publish

---

## License

MIT
