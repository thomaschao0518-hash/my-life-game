# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**My Life v4.3** is an AI-driven life simulation SaaS game (人生模拟游戏). Players create a "DNA profile" and navigate a Chinese life journey from birth year through age 65, guided by Claude AI. The entire UI is in Simplified Chinese.

Tech stack: Next.js 14 (App Router) · TypeScript 5.7 · Supabase (Auth + Postgres with RLS) · Anthropic Claude API · Stripe · Tailwind CSS · Zustand · Recharts

## Commands

```bash
npm run dev            # Start development server (localhost:3000)
npm run build          # Production build
npm run lint           # ESLint
npm run type-check     # tsc --noEmit
npm run test           # Jest (all tests)
npm run test:watch     # Jest watch mode

# Database
npm run supabase:init      # Run init-database.sh to bootstrap schema
npm run supabase:seed      # Seed test data via scripts/seed-database.ts
npm run supabase:gen-types # Regenerate database.types.ts from Supabase project

# Admin account
npx tsx scripts/create-admin.ts   # Creates aadmin@admin.com — requires SUPABASE_SERVICE_ROLE_KEY
```

## Environment Variables

`.env.local` (production values; `.env` has dev placeholders):

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # only needed for admin scripts
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-sonnet-4-6   # optional default
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
# Map Stripe price IDs → internal plan names (used by resolvePlanFromPriceId in stripe-client.ts)
STRIPE_BASIC_PRICE_ID=
STRIPE_PRO_PRICE_ID=
STRIPE_UNLIMITED_PRICE_ID=
NEXT_PUBLIC_BASE_URL=
```

## Architecture

### Core Game Data Flow

1. Player fills **DNA Profile** (`app/create/page.tsx`) — RIASEC interests, cognitive style, academic scores, family resources, gaokao score.
2. `POST /api/game/create` validates DNA, calls `generateTalents` / `calculateInitialAttributes` / `calculateInitialPersonality` from `ai-system-prompt.ts`, writes to `game_profiles` table, then calls `ClaudeClient.createNewGame()` to get the opening narrative.
3. Every AI response must contain a **SYNC_BLOCK** — a JSON payload delimited by `---SYNC_BLOCK_START---` / `---SYNC_BLOCK_END---` encoding year, age, location, career, six attributes, four personality dimensions, family state, and optionally a `finalReport`.
4. `SyncBlockParser` (`lib/sync-block-parser.ts`) extracts and validates the SYNC_BLOCK. `SyncBlockProcessor` (`lib/sync-block-processor.ts`) merges it into the DB.
5. `GameEngine` (`lib/game-engine.ts`) enforces end conditions (age ≥ 65 or health ≤ 10) and talent trigger logic.
6. The chat API route (`app/api/game/[id]/chat/route.ts`) is the single entry point for all player turns — it authenticates, verifies ownership, calls Claude, saves conversation + decision records, and updates `game_profiles`.

### Key Files

| File | Purpose |
|---|---|
| `types.ts` | All TypeScript interfaces — `Game`, `GameState`, `PlayerProfile`, `SyncData`, `FinalReport`, etc. |
| `database.types.ts` | Supabase-generated types — do not edit manually; regenerate with `supabase:gen-types` |
| `supabase-client.ts` | Browser-compatible Supabase singleton + `GameDB` class (all DB operations) |
| `ai-system-prompt.ts` | Claude system prompt template + `generateTalents`, `calculateInitialAttributes`, `calculateInitialPersonality` |
| `middleware.ts` | Route protection — public: `/`, `/auth/*`, `/terms`, `/privacy`, `/api/subscription/webhook` |
| `lib/claude-client.ts` | `ClaudeClient` — `createNewGame`, `continueGame`, `streamChat`; model from `ANTHROPIC_MODEL` env var |
| `lib/game-engine.ts` | End-condition checks, talent trigger conditions, career path logic |
| `lib/sync-block-parser.ts` | Parses + validates SYNC_BLOCK JSON; `extractTextContent` strips it for display |
| `lib/sync-block-processor.ts` | Merges parsed SYNC data into DB game state |
| `lib/stripe-client.ts` | `StripeClient` + `resolvePlanFromPriceId` (price ID → plan name via env vars) |
| `lib/game-db.ts` | Thin wrapper over `GameDB` for page-level use; `dbRowToGame` maps DB rows to `Game` interface |
| `lib/auth.ts` | Server-side auth helpers (`getCurrentUser`, `signIn`, `signUp`, `resetPassword`) |
| `lib/error-handler.ts` | `AppError` class + `handleApiError` — used by all API routes for consistent error responses |
| `lib/rate-limiter.ts` | In-memory sliding-window rate limiter (Map-based); chat API enforces 20 req/60 s per user |

### Database Schema (Supabase + RLS)

All four tables are RLS-restricted to the owning user (`user_id`):

- **`game_profiles`** — one row per save; JSONB columns: `dna`, `attributes`, `personality`, `family`, `talents`, `final_report`; also stores `chat_history` as JSONB
- **`decisions`** — one row per player turn; before/after attribute snapshots
- **`conversations`** — full Claude message history (role + content + sync_data); used to reconstruct context for multi-turn API calls
- **`subscriptions`** — `plan` (`free`/`basic`/`pro`/`unlimited`), `games_limit`, `stripe_customer_id`, `stripe_subscription_id`

### App Routes

| Route | Description |
|---|---|
| `/` | Landing / marketing page |
| `/auth/login`, `/auth/register` | Supabase email/password auth |
| `/auth/forgot-password` | Password reset email form |
| `/auth/reset-password` | Password reset form — listens for Supabase `PASSWORD_RECOVERY` event via `onAuthStateChange`; shows "invalid link" state if the event never fires |
| `/dashboard` | Game list for logged-in user |
| `/create` | 7-step DNA profile creation wizard |
| `/game/[id]` | Main game loop — AI chat + attribute panels |
| `/game/[id]/report` | Final audit report with Word export |
| `/account/settings` | Profile settings |
| `/account/subscription` | Stripe subscription management |
| `/account/subscription/success` | Post-checkout confirmation page |
| `/terms`, `/privacy` | Static legal pages (public, no auth required) |
| `/api/game/create` | POST — creates game + calls Claude for opening narrative |
| `/api/game/[id]/chat` | POST — handles every player turn |
| `/api/game/[id]` | GET — fetch game state |
| `/api/game/[id]/export/word` | GET — download Word audit report |
| `/api/subscription/plans` | GET — returns Stripe plan list |
| `/api/subscription/checkout` | POST — creates Stripe checkout session |
| `/api/subscription/management` | GET/PATCH — portal URL, cancel, resume |
| `/api/subscription/webhook` | POST — Stripe webhook (public) |

### Subscription Plan Mapping

Internal plan names (`free` / `basic` / `pro` / `unlimited`) are mapped from Stripe price IDs via `resolvePlanFromPriceId()` in `lib/stripe-client.ts`. It reads `STRIPE_BASIC_PRICE_ID`, `STRIPE_PRO_PRICE_ID`, `STRIPE_UNLIMITED_PRICE_ID` env vars. Both webhook handlers (`handleSubscriptionUpdated`, `handleCheckoutSessionCompleted`) and the checkout route use this same function — do not hardcode plan names from `price.nickname`.

`PLAN_GAMES_LIMIT` in `lib/stripe-client.ts` is the single source of truth for games allowed per plan and is written to `subscriptions.games_limit` on every subscription event.

### Game Systems

- **Six attributes** (0–100): Energy, Wealth, Health, Skill, Reputation, Happiness
- **Four personality dimensions**: Risk, Discipline, Vision, Emotion
- **Talents**: `generateTalents()` produces 2–3 talents; `result[0]` is always `revealed: true` (PRD: one talent visible at game start); others revealed in-game via `GameEngine.checkTalentCondition()`
- **Subscription tiers**: free = 1 game, basic = 3, pro = 9999, unlimited = 9999

## Sharp Edges

**`GameDB.updateGame` has no ownership check.** Always call `getGameWithOwnership(gameId, userId)` before any update path. The chat API route does this correctly — maintain the pattern.

**`handleInputChange` in `app/create/page.tsx`** must check `field.startsWith('dna.')` before any generic dot-split. The form uses three-level keys like `dna.academics.math` — splitting naively on the first dot destroys the nested object.

**`supabase-client.ts` exports a browser-compatible client** (not SSR). Use it freely in client components and API routes. The middleware uses `@supabase/ssr`'s `createServerClient` separately — do not mix them up.

**`lib/auth.ts` exports a function called `useAuth()`** that is *not* a React hook — it returns plain function references. For client components, always use the real hook from `components/auth-provider.tsx` instead.

**`ClaudeClient.continueGame`** replaces only `{{gameId}}` in the system prompt template when continuing a game — the other player-specific placeholders (`{{playerName}}`, `{{birthYear}}`, etc.) are only substituted in `createNewGame` via `buildSystemPrompt`. This is intentional: conversation history carries the context forward.

**Stripe checkout** must pass `plan.id` (Stripe price ID) to the checkout API, not `plan.productId`. The subscription page uses `plan.id` — do not change this to `productId`.

**`lib/rate-limiter.ts` is in-memory (single-server only).** The sliding-window Map is process-local — concurrent Vercel function instances each have their own store, so effective limits are per-instance in production. To enforce limits across instances, swap the Map for Upstash Redis; the `checkRateLimit` call site in the chat route is unchanged.
