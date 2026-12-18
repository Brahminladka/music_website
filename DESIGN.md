# DESIGN.md — Waveform Production

> **Brand:** WAVEFORM PRODUCTION  
> **Tagline:** SHAPING SOUNDS, CRAFTING HITS  
> **Color Rule:** Strictly logo-derived monochrome palette ONLY. Zero chromatic accents.

---

## 1. Visual Identity & Atmosphere

Waveform Production is a high-craft music production house and recording studio. Its visual language is built on **acoustic precision and gallery-grade monochrome minimalism**—inspired by analog mastering consoles, vinyl grooves, and editorial architectural monographs.

Every UI surface, border, waveform visualization, and button strictly uses the achromatic tones sampled directly from the studio's official logo editions (`LOGOS.pdf` and dark edition):
- **Edition I (Pure Daylight):** `#FFFFFF` canvas with `#0A0A0A` ink
- **Edition II (Studio Silver):** `#E3E3E3` matte silver canvas with `#0A0A0A` ink
- **Edition III (Obsidian Control Room):** `#000000` / `#0A0A0A` canvas with `#F7F7F7` ink

---

## 2. Strict Logo-Only Color Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-void` | `#000000` | Deepest pitch black background / dark logo backdrop |
| `--color-obsidian` | `#0A0A0A` | Primary dark surface & dark ink on light surfaces |
| `--color-charcoal` | `#141414` | Elevated dark cards, console modules, modals |
| `--color-graphite` | `#1F1F1F` | Hover states, secondary dark panels |
| `--color-border-dark` | `#2B2B2B` | Crisp 1px hairline dividers on dark backgrounds |
| `--color-slate` | `#737373` | Secondary metadata, timecodes, muted captions |
| `--color-ash` | `#A3A3A3` | Subtle labels, inactive nav items on dark |
| `--color-silver` | `#E3E3E3` | Official Page-2 logo matte silver background / contrast bands |
| `--color-offwhite` | `#F7F7F7` | Primary light ink on dark surfaces |
| `--color-white` | `#FFFFFF` | Official Page-1 logo pure white background / high-contrast CTA |

---

## 3. Typography

- **Headline / Display:** `Manrope` (clean geometric sans-serif echoing the `WAVEFORM PRODUCTION` wordmark) — uppercase tracking (`0.08em`–`0.22em`) for studio titles, tight tracking (`-0.025em`) for large editorial statements.
- **Body:** `Inter` — crisp readability for service breakdowns, gear lists, and booking forms.
- **Technical / Studio Telemetry:** `Space Mono` — used for sample rates (`96kHz / 24-bit`), BPM, track durations, console channels, and room availability.

---

## 4. Component & Layout Principles

- **Sharp Architectural Geometry:** Minimal radius (`4px`–`8px`, pill `9999px` reserved for audio play/pause transport and polarity toggle).
- **Hairline Grid Precision:** `1px solid` monochrome borders (`#2B2B2B` on dark, `#CCCCCC` on silver/white) create a modular mixing-console grid.
- **Acoustic Motifs:** Interactive waveform bars, concentric vinyl/soundwave arc accents, and real-time Web Audio / visual frequency scrubbers rendered purely in `#FFFFFF`, `#E3E3E3`, `#737373`, and `#0A0A0A`.
- **Polarity Switching:** Users can toggle seamlessly between **Obsidian Mode (`#0A0A0A`)** and **Studio Silver/White Mode (`#E3E3E3` / `#FFFFFF`)**, dynamically swapping the official dark/light Waveform Production logo assets.
