# StudySprint 🌿

A focused, beautiful Pomodoro study tracker for pre-med students. No backend, no accounts — everything lives in your browser.

## Features

- **Pomodoro timer** with focus / short break / long break modes
- **Subject tracking** — tag sessions with Biology, Chemistry, Math, Physics, or Other
- **Session log** — full history grouped by day
- **Stats & charts** — 7-day bar chart, subject breakdown, streak tracker
- **Dark mode** — toggle or auto-detect from system
- **100% local** — all data saved to `localStorage`, nothing leaves your device
- **Responsive** — mobile-first, works on any screen size

## Getting started locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

Then open http://localhost:3000

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import your repo
4. Vercel auto-detects Create React App — click Deploy

That's it. No environment variables needed.

## Project structure

```
src/
  components/
    Header.jsx        # Top bar with streak badge
    BottomNav.jsx     # Tab navigation
    TimerPanel.jsx    # Pomodoro timer + subject picker
    LogPanel.jsx      # Session history list
    StatsPanel.jsx    # Charts and statistics
    SettingsPanel.jsx # Timer settings + dark mode
    ProgressRing.jsx  # SVG circular progress indicator
  hooks/
    useTimer.js       # Countdown logic, mode switching, completion callback
    useDarkMode.js    # Dark mode state + persistence
  utils/
    storage.js        # All localStorage read/write helpers
  App.jsx             # Root component, tab routing
  index.js            # React entry point
  index.css           # Tailwind + global styles
```

## Customization

- **Timer durations** — adjust in Settings tab (5–60 min focus, 1–15 min break)
- **Subjects** — edit the `SUBJECTS` array in `TimerPanel.jsx`
- **Colors** — edit `tailwind.config.js` color palette

## Tech stack

- React 18
- Tailwind CSS 3
- Recharts (bar chart)
- No backend, no database, no auth
