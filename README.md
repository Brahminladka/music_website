# WAVEFORM PRODUCTION — Shaping Sounds, Crafting Hits

Official multi-page website, audio reel showcase, studio booking system, academy portal, and CMS dashboard for **Waveform Production** (**Critter Purush**), based in **Patna, Bihar, India**.

Built with React, TypeScript, Vite, and Tailwind CSS using a strict monochrome design palette derived exclusively from the Waveform Production logo (`#000000`, `#0A0A0A`, `#141414`, `#E3E3E3`, `#FFFFFF`).

## Features

- **Audio-Reactive Focus Spotlight Logo** (`/`): Animated Waveform logo that reacts in real time to 26-band FFT spectrum audio playback (`Shine & Glow`, `Naari`, `Mera Humraaz`).
- **Multi-Page Studio Architecture**:
  - `/` — Home overview, featured reels, production workflow, studio rooms
  - `/production` — Music production, vocal tracking, mixing & mastering, scoring services
  - `/releases` — Originals audio player with multi-platform streaming dropdowns (`Spotify`, `YouTube Music`, `Apple Music`, `iTunes`, `Amazon Music`, `JioSaavn`)
  - `/videos` — Embedded `@critterpurushofficial` YouTube Video Theater
  - `/studios` — Acoustic rooms & outboard gear vault (Studio A, Vocal Suite B, Mastering Suite C, Live Room)
  - `/academy` — Music Production & Audio Academy (Patna campus, `₹ INR` curriculum fees, syllabus modules, admissions form)
  - `/book` — Studio session booking configurator in `₹ INR`
  - `/critterpurush` — Passcode-protected studio control & CMS portal (default passcode: `WAVEFORM2026`, `noindex`)
- **Obsidian / Studio Silver Polarity Switcher**: Toggle live between dark and light monochrome themes.

## Local Development & Sharing

### Prerequisites
- Node.js 18+ (`npm` included)

### Run Locally or in GitHub Codespaces
```bash
npm install
npm run dev
```
Open the local server URL printed in the terminal (default `http://localhost:5173`).

### Production Build & Preview
```bash
npm run build
npm run preview
```

## Live Deployment via GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` configured for `https://brahminladka.github.io/music_website/`.

1. Open the repository **Settings -> Pages** on GitHub.
2. Under **Build and deployment -> Source**, select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the live shareable site.
