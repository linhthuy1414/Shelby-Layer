# 🌱 Shelby Layer

> A gamified storage experience built on Shelby and Aptos — connect your wallet, upload files, earn XP, complete daily quests, unlock badges, and climb the leaderboard. Every upload drives the loop forward.

[![Built on Shelby](https://img.shields.io/badge/Built%20on-Shelby-ff6a00?style=flat-square)](https://shelby.xyz)
[![Aptos](https://img.shields.io/badge/Chain-Aptos-4f8aff?style=flat-square)](https://aptoslabs.com)
[![Next.js](https://img.shields.io/badge/Framework-Next.js%2014-000?style=flat-square)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?style=flat-square)](https://typescriptlang.org)

---

## What is Shelby Layer?

Shelby Layer turns file storage into a daily ritual. Instead of a passive dashboard, every action you take — uploading a file, maintaining a streak, completing a quest — feeds back into your XP, badges, leaderboard position, and garden. The result is a storage product that feels alive.

The current version is a fully functional prototype with a real auth/session flow, a local API-backed data loop, and a polished UI ready for further integration with Aptos wallet adapters and the Shelby SDK.

---

## Core features

### Wallet auth & session flow
- Wallet adapter abstraction that auto-detects Petra and Aptos-compatible browser wallets
- Full sign-in challenge flow: nonce request → message sign → session creation → session restore
- Auth phases surfaced clearly in the UI: requesting nonce, awaiting signature, creating session, connected
- `wallet-signature` mode when the wallet supports `signMessage`; graceful `demo` fallback otherwise
- Sessions cached locally and verified via API — no blind localStorage trust

### Game loop
Every upload triggers a full recalculation across:
- **XP** — earned per upload based on file size
- **Streak** — consecutive daily upload tracking with 7-day history
- **Level** — calculated from total XP with a progress bar
- **Daily quests** — First Upload, Image Keeper, Streak Keeper, Power Stasher
- **Badges** — 8 collectible achievements unlocked from live stats
- **Leaderboard** — local weekly ranking updated after every upload
- **Garden** — visual garden that grows with each file uploaded
- **Activity feed** — real-time log of uploads, quest completions, badge unlocks, and rank changes

### UI highlights
- Active nav state with highlight and mobile bottom navigation bar
- Streak card with level progress bar and per-day file counts
- Quest board with color-coded progress bars and daily XP summary
- Leaderboard with gold/silver/bronze rank badges and your-position callout
- Badge showcase with collection progress bar and unlock dates
- Garden canvas with plant hover effects, today badge, and rarity highlights
- Activity feed with type-specific icons and XP pills
- Upload history with file type tags and total XP summary
- Stat cards with hover scale and accent color system

---

## Architecture

### Frontend
- Next.js 14 App Router
- Zustand store for UI state with localStorage persistence
- `WalletProvider` managing the full auth/session lifecycle
- Component-driven layout with `AppShell`, `SectionCard`, and modular feature components

### Backend
- Next.js route handlers for all API endpoints
- Local JSON file store under `data/`
- `lib/game-engine.ts` — central engine for XP, streak, quest, badge, leaderboard, and activity calculations

### Data files
- `data/uploads.json`
- `data/sessions.json`
- `data/activity.json`
- `data/nonces.json`

### API routes

| Method | Route | Purpose |
|--------|-------|---------|
| `POST` | `/api/auth/nonce` | Issue a sign-in challenge nonce |
| `POST` | `/api/auth/session` | Create a session from signed challenge |
| `GET` | `/api/auth/session` | Restore an existing session |
| `DELETE` | `/api/auth/session` | Destroy a session |
| `GET` | `/api/dashboard` | Fetch full dashboard payload |
| `POST` | `/api/uploads` | Record uploads and recalculate game state |

---

## Getting started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Type check & build

```bash
npm run type-check
npm run build
```

---

## Project structure

```
app/                    # Next.js App Router pages and API routes
  api/auth/             # Nonce, session create/restore/delete
  api/dashboard/        # Dashboard payload endpoint
  api/uploads/          # Upload record + game loop recalculation
  garden/               # Garden page
  quests/               # Quests page
  wars/                 # Storage Wars leaderboard page
  profile/              # User profile page
components/
  modules/              # AppShell, StreakCard, QuestBoard, LeaderboardPreview,
                        # GardenPreview, BadgeShowcase, RecentActivity,
                        # UploadZone, UploadHistory, StatCard, SectionCard
  providers/            # WalletProvider (auth/session lifecycle)
lib/
  game-engine.ts        # Central XP, streak, quest, badge, leaderboard logic
  wallet-auth.ts        # Wallet adapter abstraction
  badges.ts             # Badge definitions and unlock conditions
  quests.ts             # Daily quest definitions
  api.ts                # Client-side API helpers
  shelby.ts             # Shelby upload abstraction and XP calculator
  mock-data.ts          # Seed data and leaderboard fallback
  default-dashboard.ts  # Empty state defaults
store/
  useGameStore.ts       # Zustand store with persistence
types/
  index.ts              # All shared TypeScript types
data/                   # Local JSON persistence
```

---

## Current state

### What's working
- Full auth flow with nonce/challenge/session lifecycle
- `wallet-signature` path ready for real Petra/Aptos adapter
- Demo-safe fallback for wallets that don't support `signMessage`
- Upload → XP → streak → quest → badge → leaderboard → activity loop fully connected
- Dashboard recalculated from real data store on every upload
- Persistent local state via Zustand + localStorage

### Known limitations
- Signature verification is scaffolded but not enforced server-side
- No production database — all data lives in local JSON files
- No Shelby SDK production write path yet
- Leaderboard is local — no real cross-user backend
- No season system or persistent quest claim state per user profile

---

## Roadmap

- [ ] Plug in real Aptos wallet adapter and verify `signMessage` server-side
- [ ] Migrate to httpOnly cookie sessions or a proper session store
- [ ] Replace JSON files with SQLite / Postgres / Supabase
- [ ] Connect Shelby SDK for production blob writes
- [ ] Real cross-user leaderboard with persistent profiles
- [ ] Season system with timed campaigns and quest resets
- [ ] XP multipliers and combo bonuses for power uploaders

---

## License

MIT
