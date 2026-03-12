# 🌱 Shelby Forge

> A demo product for Shelby storage with a clearer game loop: auth/session with a signMessage-ready scaffold, data flow through a local API, and uploads that trigger XP, quests, activity, leaderboard, and history updates.

[![Built on Shelby](https://img.shields.io/badge/Built%20on-Shelby-ff6a00?style=flat-square)](https://shelby.xyz)
[![Aptos](https://img.shields.io/badge/Chain-Aptos-4f8aff?style=flat-square)](https://aptoslabs.com)
[![Next.js](https://img.shields.io/badge/Framework-Next.js%2014-000?style=flat-square)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?style=flat-square)](https://typescriptlang.org)

---

## What is Shelby Forge?

Shelby Forge is a product demo prototype. Users connect a wallet session, receive a nonce/sign-in message, create a local session, upload files to the Shelby prototype, and have the entire dashboard sync back through the API.

This version makes no claims to being production-ready. The direction it takes:

- More genuine auth than the old mock
- A data loop where everything connects
- Code with clean enough abstraction to swap in a real Petra/Aptos adapter later
- Still demo-safe if a real wallet or dependency is unavailable

---

## What's currently included

### 1) Wallet auth / session flow

- Wallet adapter abstraction in `lib/wallet-auth.ts`
- Auto-detects browser wallets like Petra / Aptos-compatible if present
- Clear sign-in challenge flow via:
  - `POST /api/auth/nonce`
  - `POST /api/auth/session`
  - `GET /api/auth/session?sessionToken=...`
  - `DELETE /api/auth/session`
- `WalletProvider` now exposes cleaner phases:
  - requesting nonce
  - awaiting signature / demo proof
  - creating session
  - connected
- Session is cached locally and restored via API check, rather than being dumped into localStorage and trusted blindly
- If the wallet supports `signMessage`, the flow runs in `wallet-signature` mode
- If not, the app falls back to `demo` mode — but still runs through nonce/challenge/session logic, so the sign-in experience is more coherent than the old mock connect

> Note: On-chain / server-side signature verification is not yet implemented. The abstraction layer has a clear place to plug in a real Petra/Aptos adapter later.

### 2) Game / data flow

- `GET /api/dashboard` builds the dashboard payload from the local JSON store
- `POST /api/uploads` writes upload metadata and recalculates the full dashboard loop
- Each upload triggers updates to:
  - upload history
  - streak history
  - weekly XP / weekly uploads
  - daily quest progress
  - badge unlocks
  - recent activity
  - local leaderboard position
  - garden highlights
- The dashboard no longer relies primarily on static mocks; mocks now serve only as base/fallback for empty states
- `lib/game-engine.ts` centralizes dashboard calculation logic instead of scattering it across routes

### 3) UI / product feel

- The upload zone displays auth mode, auth phase, nonce challenge, and session state
- Weekly campaign progress pulls from the data loop instead of hardcoded text
- Leaderboard reads from the local dashboard payload
- Garden highlights read from the local dashboard payload
- Activity feed reflects uploads, quest completions, badge unlocks, and social rank updates
- Stat cards and upload history sync with new data after each upload

---

## Architecture overview

### Frontend
- Next.js 14 App Router
- Zustand store for holding UI state after dashboard sync
- `WalletProvider` for auth/session lifecycle

### Internal backend
- Next.js route handlers
- Local JSON storage under the `data/` directory
- `lib/game-engine.ts` for computing stats, quests, badges, leaderboard, and activity

### Data files
- `data/uploads.json`
- `data/activity.json`
- `data/sessions.json`
- `data/nonces.json`

---

## 🚀 Running locally

### Install dependencies

```bash
npm install
```

### Start dev server

```bash
npm run dev
```

Open `http://localhost:3000`

### Type check / build

```bash
npm run type-check
npm run build
```

---

## Key files added or modified

```
app/api/auth/nonce/route.ts
app/api/auth/session/route.ts
app/api/dashboard/route.ts
app/api/uploads/route.ts
app/page.tsx
components/modules/AppShell.tsx
components/modules/GardenPreview.tsx
components/modules/LeaderboardPreview.tsx
components/modules/UploadZone.tsx
components/providers/WalletProvider.tsx
lib/api.ts
lib/default-dashboard.ts
lib/game-engine.ts
lib/wallet-auth.ts
store/useGameStore.ts
types/index.ts
README.md
```

---

## Current state of auth / data / game flow

### Auth
- Nonce + sign-in message + local session restore are all in place
- Wallet-signature-ready path works if the browser wallet supports `signMessage`
- Demo-safe fallback path if a real wallet is unavailable
- No real signature verification yet; no cookie auth or production session hardening

### Data
- Uploads, sessions, and activity go through real API routes within the app
- Persisted locally via JSON files
- Dashboard is recalculated from the data store rather than being mock-only
- No real database, no production Shelby blob writes, no proper realtime multi-user backend yet

### Game flow
- Uploads directly affect streak, XP, quests, badges, activity, leaderboard, and history
- Garden highlights and weekly goals reflect this loop
- No real multiplayer, no season system, no persistent quest claim state per user profile, and no complete cross-user realtime leaderboard yet

---

## Planned next steps

- Integrate the real Aptos wallet adapter and verify `signMessage` properly
- Move sessions to httpOnly cookies or a proper backend session store
- Replace JSON storage with SQLite / Postgres / Supabase
- Build a real per-user leaderboard instead of the current local/mock fallback
- Plug in the real Shelby SDK for the upload/write path once integration is stable

---

## 📄 License

MIT
