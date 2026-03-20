# Tech Debt Audit Report

**Date:** 2026-03-19
**Auditor:** Sentinel (automated)
**Scope:** 6 projects across the Shaydee portfolio

---

## Scoring Legend

Each finding is scored:
- **Impact (1-5):** How much this affects product quality, reliability, or velocity
- **Risk (1-5):** Likelihood of causing a real problem (security breach, outage, data loss)
- **Effort (1-5):** Difficulty to fix (1 = trivial, 5 = major refactor)
- **Priority = (Impact + Risk) x (6 - Effort)** — higher is more urgent

---

## Top 10 Across All Projects

| # | Project | Finding | Impact | Risk | Effort | Priority |
|---|---------|---------|--------|------|--------|----------|
| 1 | All 6 | No CI/CD pipelines — zero automated checks on push | 5 | 5 | 3 | **30** |
| 2 | All 6 | No error monitoring (Sentry, etc.) — blind to production errors | 5 | 5 | 2 | **40** |
| 3 | BrandNamer | 2 npm vulnerabilities (1 high: flatted prototype pollution, 1 moderate: Next.js CVEs) | 4 | 5 | 1 | **45** |
| 4 | MentionPulse | 1 high npm vulnerability (flatted prototype pollution) | 4 | 5 | 1 | **45** |
| 5 | Shaydee Dashboard | API routes have no auth or rate limiting — open to abuse | 5 | 5 | 2 | **40** |
| 6 | AskDash | @anthropic-ai/sdk pinned at 0.39.0 — current is 0.80.0 (41 major versions behind) | 4 | 4 | 2 | **32** |
| 7 | LearnFlow | Project is an empty shell — only OG images exist, no code | 5 | 3 | 5 | **8** |
| 8 | MentionPulse | No tests anywhere (frontend or backend) | 4 | 4 | 4 | **16** |
| 9 | PromptPacks | Missing .env.example — 6 env vars undocumented | 3 | 4 | 1 | **35** |
| 10 | AskDash | 19 console.log statements in production server code | 3 | 3 | 1 | **30** |

> **Note:** Items 1 and 2 are systemic across all projects and should be the first investment. Items 3-4 are one-command fixes (`npm audit fix`).

---

## Project 1: MentionPulse

**Stack:** React + Vite frontend / FastAPI + Celery + PostgreSQL backend
**Deployment:** Vercel (frontend) + Railway (backend)

### Code Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No TODO/FIXME comments in source code | - | - | - | Clean |
| No console.log in frontend source | - | - | - | Clean |
| No print() statements in Python backend | - | - | - | Clean |
| No hardcoded secrets in source code | - | - | - | Clean |
| `__pycache__/` directories exist on disk (but not tracked by git) | 1 | 1 | 1 | 10 |

### Architecture Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| CORS allows `["*"]` for methods and headers — overly permissive | 3 | 3 | 1 | **30** |
| Project root contains legacy dirs (`mentionpulse-backend-master/`, `mentionpulse-landing/`, `reddit-monitor/`) that appear abandoned | 2 | 1 | 1 | 15 |
| Good: Rate limiting via slowapi, proper CORS origin config via env var | - | - | - | Clean |

### Test Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Zero tests — no test files in frontend or backend | 4 | 4 | 4 | **16** |
| vitest is a devDependency but no test files exist | 2 | 1 | 1 | 15 |
| No test script defined in frontend package.json | 2 | 1 | 1 | 15 |

### Dependency Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **1 high vulnerability:** flatted <=3.4.1 prototype pollution | 4 | 5 | 1 | **45** |
| 14 outdated packages (major: tailwindcss 3->4, vite 7->8, zod 3->4, date-fns 3->4, recharts 2->3) | 3 | 2 | 3 | 15 |
| Backend Python deps have no pinned versions for most packages (using `>=`) | 3 | 3 | 2 | 24 |

### Documentation Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| README is only 18 lines — minimal, just points to sub-READMEs | 2 | 1 | 1 | 15 |
| .env.example exists for both frontend and backend | - | - | - | Clean |

### Infrastructure Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No CI/CD — no `.github/workflows/` | 5 | 5 | 3 | **30** |
| No error monitoring (no Sentry/LogRocket/etc.) | 5 | 5 | 2 | **40** |
| .env files exist on disk but are properly gitignored | - | - | - | Clean |
| Deployment configs present (Dockerfile, railway.toml, vercel.json) | - | - | - | Clean |

---

## Project 2: LearnFlow

**Stack:** Was supposed to be Next.js — currently an empty project
**Deployment:** Vercel (staging exists at learnflow-sepia.vercel.app)

### Overall Assessment

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **Project is an empty shell** — contains only `public/og-image.png` and `public/og-image.svg`. No package.json, no source code, no .gitignore, no README | 5 | 3 | 5 | **8** |
| The deployed Vercel site may be serving an older version not matching this repo | 3 | 2 | 1 | 25 |

> This project needs to either be rebuilt from scratch or the correct codebase needs to be located. The CLAUDE.md references `src/server.js`, `src/prompt.js`, and `public/index.html` — none of which exist.

---

## Project 3: AskDash

**Stack:** React Vite (client) + Express (server) + Supabase + Clerk
**Deployment:** Not yet deployed (no deploy config found)

### Code Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| 1 TODO comment in `server/routes/queries.js`: "Move to a database column (is_shared BOOLEAN) in production" | 3 | 2 | 2 | 20 |
| **19 console.log statements** across server code (server.js, auth.js, billing.js, emailDigest.js, llm.js) | 3 | 3 | 1 | **30** |
| Root package.json has `main: "generate-spec.js"` and test script is `echo "Error: no test"` — stale config | 2 | 1 | 1 | 15 |

### Architecture Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| CORS properly scoped to FRONTEND_URL env var in production | - | - | - | Clean |
| Rate limiting middleware present | - | - | - | Clean |
| Auth middleware via Clerk present | - | - | - | Clean |
| Monorepo has 3 separate package.json files (root, client, server) — root one is stale | 2 | 1 | 1 | 15 |

### Test Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Server has 5 unit tests (security, llm, promptBuilder, responseCache, insightHelpers) | - | - | - | Partial |
| Integration test directory exists but is empty | 3 | 3 | 3 | 18 |
| No frontend tests at all | 3 | 3 | 4 | 12 |
| Test script works (`vitest run`) — properly configured | - | - | - | Clean |

### Dependency Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **@anthropic-ai/sdk at 0.39.0** — current is 0.80.0 (41 versions behind, likely breaking changes) | 4 | 4 | 2 | **32** |
| 0 npm audit vulnerabilities in both client and server | - | - | - | Clean |
| svix slightly outdated (1.88.0 -> 1.89.0) | 1 | 1 | 1 | 10 |

### Documentation Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| README exists at 105 lines — adequate | - | - | - | Clean |
| .env.example exists for root and client | - | - | - | Clean |

### Infrastructure Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No CI/CD — no `.github/workflows/` | 5 | 5 | 3 | **30** |
| No error monitoring | 5 | 5 | 2 | **40** |
| No deployment config (no vercel.json, Dockerfile, etc.) | 4 | 3 | 2 | 28 |
| .env files properly gitignored | - | - | - | Clean |

---

## Project 4: PromptPacks

**Stack:** Static site + Vercel serverless functions (Node), Stripe for payments
**Deployment:** Vercel (vercel.json present)

### Code Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No TODO/FIXME comments | - | - | - | Clean |
| 20 console.log statements — mostly in setup scripts (acceptable) and 1 in webhook.js (production) | 2 | 2 | 1 | 20 |
| No hardcoded secrets | - | - | - | Clean |

### Architecture Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Rate limiting implemented via Upstash Redis — good | - | - | - | Clean |
| LLM safety module present (`api/llm-safety.js`) | - | - | - | Clean |
| Static site with serverless functions — simple and appropriate | - | - | - | Clean |

### Test Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Zero tests — test script is `echo "Error: no test"` | 4 | 4 | 3 | **24** |
| Payment/webhook flows are untested — highest risk area | 4 | 5 | 3 | **27** |

### Dependency Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| 0 npm audit vulnerabilities | - | - | - | Clean |
| All dependencies appear current | - | - | - | Clean |

### Documentation Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **No README.md** | 3 | 2 | 1 | **25** |
| **No .env.example** — 6 env vars needed (STRIPE_SECRET_KEY, ANTHROPIC_API_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, STRIPE_WEBHOOK_SECRET, STRIPE_PRO_PRICE_ID) | 3 | 4 | 1 | **35** |

### Infrastructure Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No CI/CD | 5 | 5 | 3 | **30** |
| No error monitoring | 5 | 5 | 2 | **40** |
| .env properly gitignored | - | - | - | Clean |
| vercel.json present — deployment configured | - | - | - | Clean |

---

## Project 5: BrandNamer

**Stack:** Next.js 16 + TypeScript + Tailwind CSS 4
**Deployment:** Vercel

### Code Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No TODO/FIXME comments | - | - | - | Clean |
| No console.log statements in source | - | - | - | Clean |
| No hardcoded secrets | - | - | - | Clean |

### Architecture Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Rate limiting implemented (both client-side daily limit and server-side IP limit) | - | - | - | Clean |
| Well-structured Next.js app router layout (app/, api/, blog/, generator/) | - | - | - | Clean |
| SEO pages present (sitemap.ts, blog, about, privacy, terms) | - | - | - | Clean |

### Test Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Zero tests — no test files, no test script in package.json | 3 | 3 | 3 | **18** |

### Dependency Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **1 high vulnerability:** flatted <=3.4.1 prototype pollution | 4 | 5 | 1 | **45** |
| **1 moderate vulnerability:** Next.js 16.1.6 has multiple CVEs (HTTP smuggling, CSRF bypass, DoS via image cache, unbounded buffering) | 4 | 4 | 1 | **40** |
| @anthropic-ai/sdk at 0.78.0 — current is 0.80.0 (minor, low risk) | 1 | 1 | 1 | 10 |
| next pinned at 16.1.6 — 16.2.0 available with security fixes | 4 | 4 | 1 | **40** |
| react/react-dom at 19.2.3 — 19.2.4 available | 1 | 1 | 1 | 10 |

### Documentation Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| README is 36 lines — basic but present | 2 | 1 | 1 | 15 |
| .env.example exists | - | - | - | Clean |

### Infrastructure Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No CI/CD | 5 | 5 | 3 | **30** |
| No error monitoring | 5 | 5 | 2 | **40** |
| .env.local exists but is properly gitignored (`.env*` in .gitignore) | - | - | - | Clean |
| No explicit vercel.json but Next.js auto-deploys on Vercel | - | - | - | Clean |

---

## Project 6: Shaydee Marketing Dashboard

**Stack:** Next.js 16 + TypeScript + Tailwind CSS 4 + Supabase
**Deployment:** Not yet deployed

### Code Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No TODO/FIXME in source code | - | - | - | Clean |
| No console.log in source code | - | - | - | Clean |
| No hardcoded secrets | - | - | - | Clean |

### Architecture Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **API routes have no authentication** — POST /api/ingest, /api/posts, /api/posts/bulk are open to anyone | 5 | 5 | 2 | **40** |
| **No rate limiting on API routes** | 4 | 4 | 2 | **32** |
| Small app — clean structure (app/, components/, lib/) | - | - | - | Clean |
| Supabase schema tracked in `supabase-schema.sql` | - | - | - | Clean |

### Test Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| Zero tests — no test files, no test script | 3 | 3 | 3 | **18** |

### Dependency Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| 0 npm audit vulnerabilities | - | - | - | Clean |
| All deps appear up to date (`npm outdated` returned nothing) | - | - | - | Clean |

### Documentation Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| **No README.md** at project root or dashboard level | 3 | 2 | 1 | **25** |
| .env.example exists for dashboard | - | - | - | Clean |
| **No .gitignore at project root** (only at dashboard/ level) | 2 | 3 | 1 | 25 |

### Infrastructure Debt

| Finding | Impact | Risk | Effort | Priority |
|---------|--------|------|--------|----------|
| No CI/CD | 5 | 5 | 3 | **30** |
| No error monitoring | 5 | 5 | 2 | **40** |
| No deployment config — not yet deployed | 4 | 3 | 2 | 28 |
| .env.local properly gitignored at dashboard level | - | - | - | Clean |

---

## Cross-Project Systemic Issues

### 1. No CI/CD Anywhere (Priority: 30)
None of the 6 projects have GitHub Actions workflows. This means:
- No automated linting on PR
- No automated test runs
- No build verification before merge
- No automated dependency security scanning

**Recommended fix:** Create a shared workflow template with lint + test + build steps. Apply to all projects. Effort: 3 (one-time setup, then copy).

### 2. No Error Monitoring Anywhere (Priority: 40)
None of the 6 projects use Sentry, LogRocket, Bugsnag, or any error tracking. Production errors go completely unnoticed unless a user reports them.

**Recommended fix:** Add Sentry free tier to all projects. For Next.js apps, use `@sentry/nextjs`. For Express, use `@sentry/node`. For FastAPI, use `sentry-sdk[fastapi]`. Effort: 2 per project.

### 3. Anthropic SDK Version Fragmentation
Three projects use @anthropic-ai/sdk at different versions:
- AskDash: **0.39.0** (dangerously old)
- BrandNamer: 0.78.0
- PromptPacks: 0.80.0 (current)

**Recommended fix:** Update all to latest (0.80.0). AskDash update may require API changes. Effort: 2-3.

### 4. Test Coverage Is Nearly Zero
- MentionPulse: 0 tests
- LearnFlow: N/A (no code)
- AskDash: 5 unit tests (server only, no integration, no frontend)
- PromptPacks: 0 tests
- BrandNamer: 0 tests
- Shaydee Dashboard: 0 tests

**Recommended fix:** Start with critical paths — payment webhooks (PromptPacks, AskDash), auth flows, API routes. Effort: 4.

---

## Quick Wins (Effort = 1, do this week)

| Project | Action | Priority |
|---------|--------|----------|
| BrandNamer | Run `npm audit fix --force` to update Next.js to 16.2.0 and fix flatted | **45** |
| MentionPulse | Run `npm audit fix` in frontend to fix flatted vulnerability | **45** |
| PromptPacks | Create `.env.example` with 6 required env vars | **35** |
| AskDash | Replace console.log with proper logger (winston/pino) or remove | **30** |
| PromptPacks | Create a basic README.md | **25** |
| Shaydee | Create a basic README.md | **25** |
| Shaydee | Add .gitignore at project root | **25** |

---

## Summary Stats

| Project | Critical | High | Medium | Low | Clean |
|---------|----------|------|--------|-----|-------|
| MentionPulse | 0 | 3 | 5 | 3 | 7 |
| LearnFlow | 1 (empty project) | 0 | 0 | 0 | 0 |
| AskDash | 0 | 3 | 4 | 3 | 7 |
| PromptPacks | 0 | 3 | 2 | 1 | 5 |
| BrandNamer | 0 | 4 | 1 | 2 | 6 |
| Shaydee Dashboard | 0 | 4 | 2 | 0 | 5 |
| **Cross-Project** | 0 | 3 | 1 | 0 | 0 |

**Total findings:** 44 actionable items (1 critical, 20 high, 15 medium, 9 low)
**Estimated total effort to clear all debt:** ~15-20 focused hours
