# FearlessForge — Pro League of Legends Fearless Draft Bo5 & Macro Scouting Desk

**Built for:** Cloud9 x JetBrains: *Sky's The Limit Hackathon 2026–2027* (Category 2: League of Legends Macro Scouting & Fearless Draft Management)  
**Live App:** `https://ethansawyerpgh-collab.github.io/fearlessforge/`  
**Commercial Starter Kit (Polar.sh):** [Bo5 Fearless Draft & Esports Analytics Engine Kit ($29)](https://buy.polar.sh/polar_cl_O0OeQ4C2W2Jc1ScvW1b2TTGyU1P8D6JPRJZYA0ken3q)  
**License:** MIT

## Problem Solved for Pro Coaching Staff
Under **True Fearless Draft** in a Best-of-5 series, every champion picked by *either* team in Games 1–4 is permanently removed from the remaining games (10 locked after Game 1, 20 after Game 2, 30 after Game 3, 40 entering Silver Scrapes Game 5). Traditional draft simulators ignore cross-game champion depletion, flex ambiguity, and role-specific S-tier cliffs.

**FearlessForge** gives League of Legends coaches and analysts a deterministic, sub-millisecond Bo5 war-table right in the browser:

- **Official 20-Step Tournament Pick/Ban Engine:** Enforces exact LCS/LTA/LCK/Worlds Phase 1 & Phase 2 pick/ban sequence and permanent cross-game Fearless champion lockouts (`G1`–`G4` badges).
- **Cross-Game Role-Pool Exhaustion Heatmap:** Tracks remaining S-tier and total viable pro picks per role (`Top`, `Jungle`, `Mid`, `Bot`, `Support`) and triggers `Thinning` / `CRITICAL PINCH` alerts before Game 4–5 cliffs.
- **Explainable Algorithmic Recommender:** Scores every open champion for the active ban or pick step using open-role fit, team scouting priority pool, flex-pick ambiguity, ally synergy pairs, enemy counter matchups, and composition holes (AP balance, primary engage, frontline).
- **Live 5-Axis Composition Radar (Inline SVG):** Real-time Blue vs. Red overlay across Early Priority, Teamfight Engage, Late Scaling, Poke/Range, and Frontline Stability, plus automatic Full-AD / Low-Engage / Squishy-Frontline draft warnings.
- **GRID Esports Series JSON Importer & Markdown Prep Exporter:** Paste any GRID-formatted series JSON payload (or load the included 2-game LTA Playoffs sample with 20 instant Fearless locks) and export a structured Markdown scouting dossier in one click.

## Running & Testing Locally

Zero external dependencies — requires Node.js 22+ only to run the automated test suite:

```shell
# Run all automated Fearless Draft & GRID adapter unit tests
node --test tests/fearless-engine.test.mjs
```

Open `index.html` in WebStorm / IntelliJ IDEA's built-in preview server (or any static HTTP server) to run the live interactive draft room.

## Architecture

- `index.html`, `styles.css` — Broadcast-ready Cloud9 slate & electric-sky war-table UI
- `src/champions.js` — 60 pro-meta champions with flex roles, damage profiles, coaching ratings, synergy & counter graphs
- `src/scouting.js` — Team scouting dossiers + sample GRID Bo5 series JSON payload
- `src/fearless-engine.js` — 20-step tournament Fearless state machine, role assignment, pool exhaustion heatmap, and explainable recommender
- `src/grid-adapter.js` — GRID series JSON importer and Markdown coaching brief exporter
- `src/app.js` — Interactive browser UI controller + inline SVG 5-axis radar renderer
- `tests/fearless-engine.test.mjs` — Automated Node test suite
