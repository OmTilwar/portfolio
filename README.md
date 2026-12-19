# Om Pratap Tilwar — Portfolio

Built from `MASTER_RESUME_KIT.md` (v2.4) and a live audit of [github.com/OmTilwar](https://github.com/OmTilwar).

Design language: **"the receipts"** — warm archival paper light mode (plus dark mode toggle), self-hosted **Source Serif 4**, highlighter-marked headline numbers, tactile spring motion (`framer-motion`), and zero invented metrics.

## Interactive Features (v2)
- **Hero Receipt Deck:** switch between flagship metrics (Amazon ER, ClinVar Missense ML, Navaa) above the fold.
- **Navaa Architecture Diff:** toggle `Oct · Intent Router` vs `Nov · Reader + Engine` right inside the Design Stencil experience card.
- **10M-Record Pipeline Explorer:** interactive 5-stage walkthrough of the Amazon ML Challenge 2026 pipeline with animated funnel progress.
- **Interactive Benchmark Lab:** switch ClinVar evaluation views (`Time-Travel AUROC`, `AUPRC`, `Unseen Genes`, `Calibration ECE`) and Amazon ER views (`Progression`, `Key gains`).
- **Command Palette (`⌘K` / `Ctrl+K`):** powered by `cmdk` for instant keyboard navigation across all 13 projects, sections, links, copy actions, and theme toggle.
- **Case-Study Drawer:** spring slide-over with `← / →` keyboard switching between projects, copy repo URL button, verification badges, and honest caveats.
- **Reading Progress Hairline & Scroll-Spy Nav:** smooth scroll progress indicator + active section underline.

## Versioning
- `v1-editorial-draft` — original static editorial draft (tagged on GitHub).
- `v2-interactive` — dynamic, interactive edition with Framer Motion + `cmdk`.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy

Works out of the box on Vercel, Netlify, or Cloudflare Pages:
- **Build command:** `npm run build`
- **Output directory:** `dist`
