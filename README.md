# Picks Studio · Official Brand & Product Portal

Official studio showcase for **Picks** and its three native SwiftUI iOS 26 / iPadOS Liquid Glass applications:

- **Pickup** — Minimalist local-first journal & memory timeline (`https://pickup-ios.pages.dev`)
- **Pickplan** — Plain-language task planner with smart time grouping (`https://pickplan-ios.pages.dev`)
- **PickBank** — Int64 precision ledger & 8-species pixel habitat (`https://pickbank-ios.smartlotus1130.workers.dev`)

## Architecture

Zero-dependency static site (`public/index.html`, `public/styles.css`, `public/app.js`, `public/canvas.js`, `public/favicon.svg`) served from Cloudflare Workers (`worker.js`).

## Endpoints

- Production Worker: `https://picks.smartlotus1130.workers.dev`
- Custom Domain: `https://picks.ccwu.cc`
- Shortlinks: `/pickup`, `/pickplan`, `/pickbank`
