# AutoResearch: Pipeline Optimization Report

**Research Question:** How can we optimize the Shaydee Marketing pipeline's agent prompts, skill assignments, and autonomous loop structure to maximize output quality and minimize wasted cycles?

**Date:** 2026-03-19
**Iterations:** 3 (converged)
**Candidates evaluated:** 27 improvement proposals across 3 iterations
**Method:** AutoResearch iterative loop — generate proposals, score against rubric, keep winners, discard losers, inject new ideas each round

---

## Rubric

| Criterion | Weight | 1 (Bad) | 5 (OK) | 10 (Great) |
|-----------|--------|---------|--------|------------|
| Output quality improvement | 3x | No measurable improvement | Minor improvements | Major quality jump in agent outputs |
| Autonomy | 3x | Still needs human intervention every cycle | Mostly autonomous with occasional checks | Fully autonomous, self-correcting |
| Efficiency | 2x | Agents duplicate work or produce unused output | Some overlap | Zero waste, every output feeds the next step |
| Coverage | 2x | Misses important marketing channels or tasks | Covers main channels | Comprehensive coverage of all relevant channels |
| Adaptability | 1x | Static, same actions every day | Adjusts weekly based on metrics | Real-time adaptation based on performance data |

**Max possible score:** 110 (weighted)

---

## Iteration Log

### Iteration 0 — Baseline Assessment

Scored the current pipeline as-is against the rubric.

| Criterion | Score | Weight | Weighted | Evidence |
|-----------|-------|--------|----------|----------|
| Output quality | 8 | 3x | 24 | All agents graded A- or above. SEO audits are particularly strong with copy-paste code fixes. |
| Autonomy | 5 | 3x | 15 | Orchestrator runs the sequence, but TASKS.md is stale (tasks not moved to Done). No feedback loop from Performance Reviewer back into next cycle automatically. Human needed to fix showstoppers. |
| Efficiency | 5 | 2x | 10 | Wednesday was overloaded (4+ tasks). Keyword research done in SEO audit but also scheduled as separate Thursday task. Content Creator and SEO Specialist overlap on content-strategy skill. |
| Coverage | 6 | 2x | 12 | LinkDrop received zero coverage. No analytics tracking audit. No email marketing infrastructure verified. Instagram not activated. |
| Adaptability | 3 | 1x | 3 | First run, so no adaptation yet. But no mechanism exists for auto-adjusting — the plan is static until the Strategist manually rewrites it. |
| **TOTAL** | | | **64/110** | |

### Iteration 1 — First Improvement Proposals (10 candidates)

Generated 10 proposals, scored, pruned to 7.

| # | Proposal | Quality (3x) | Autonomy (3x) | Efficiency (2x) | Coverage (2x) | Adaptability (1x) | Total | Status |
|---|----------|-------------|---------------|-----------------|---------------|-------------------|-------|--------|
| 1 | Add a CONTEXT-CHAIN: each agent writes a `handoff.json` summarizing decisions/findings for downstream agents | 7/21 | 8/24 | 9/18 | 6/12 | 7/7 | 82 | KEPT |
| 2 | Performance Reviewer auto-patches MARKETING-PLAN.md with actuals and next-cycle adjustments | 6/18 | 9/27 | 7/14 | 5/10 | 9/9 | 78 | KEPT |
| 3 | Add `[DOMAIN]` placeholder convention to all agent prompts to prevent staging URL leaks | 8/24 | 7/21 | 6/12 | 5/10 | 4/4 | 71 | KEPT |
| 4 | Split Social Media agent into per-platform sub-agents | 5/15 | 4/12 | 3/6 | 8/16 | 5/5 | 54 | KEPT |
| 5 | Add a "Pre-flight Check" agent that validates technical prerequisites before marketing push | 7/21 | 8/24 | 6/12 | 7/14 | 5/5 | 76 | KEPT |
| 6 | Merge SEO Specialist and Growth Hacker into one agent | 4/12 | 5/15 | 7/14 | 4/8 | 3/3 | 52 | KEPT |
| 7 | Add explicit "input files" and "output files" sections to every agent prompt | 7/21 | 7/21 | 8/16 | 5/10 | 4/4 | 72 | KEPT |
| 8 | Create a daily standup summary that all agents can read | 5/15 | 6/18 | 4/8 | 4/8 | 6/6 | 55 | DROPPING |
| 9 | Add Instagram to active channels immediately | 3/9 | 5/15 | 3/6 | 7/14 | 3/3 | 47 | DROPPING |
| 10 | Quadruple the number of skills per agent | 2/6 | 3/9 | 2/4 | 6/12 | 2/2 | 33 | DROP |

**Drops:**
- #8 (Daily standup): Redundant with Performance Reviewer's daily report. Would add overhead without new information.
- #9 (Instagram now): Products aren't live yet. Instagram needs visual assets. Low ROI before launch.
- #10 (More skills): More skills = more context loading = slower execution. Quality over quantity.

### Iteration 2 — Deepened Survivors + 4 New Injections

| # | Proposal | Quality (3x) | Autonomy (3x) | Efficiency (2x) | Coverage (2x) | Adaptability (1x) | Total | Delta | Status |
|---|----------|-------------|---------------|-----------------|---------------|-------------------|-------|-------|--------|
| 1 | CONTEXT-CHAIN handoff mechanism | 8/24 | 8/24 | 9/18 | 6/12 | 7/7 | 85 | +3 | PROMOTED |
| 2 | Performance Reviewer auto-patches plan | 7/21 | 9/27 | 8/16 | 5/10 | 9/9 | 83 | +5 | PROMOTED |
| 5 | Pre-flight Check phase (not a new agent — add to Orchestrator) | 8/24 | 9/27 | 7/14 | 7/14 | 5/5 | 84 | +8 | PROMOTED |
| 7 | Explicit I/O contracts in agent prompts | 8/24 | 7/21 | 9/18 | 5/10 | 4/4 | 77 | +5 | PROMOTED |
| 3 | `[DOMAIN]` placeholder convention | 8/24 | 7/21 | 6/12 | 5/10 | 4/4 | 71 | 0 | KEPT |
| 4 | Split Social Media into sub-agents | 5/15 | 4/12 | 3/6 | 8/16 | 5/5 | 54 | 0 | KEPT |
| 6 | Merge SEO + Growth Hacker | 4/12 | 5/15 | 7/14 | 4/8 | 3/3 | 52 | 0 | DROPPING |
| **NEW** 11 | Orchestrator load-balancing: max 3 tasks per agent per cycle | 7/21 | 8/24 | 9/18 | 6/12 | 6/6 | 81 | NEW | KEPT |
| **NEW** 12 | Add "Blocker Detection" to Orchestrator: if agent output references a showstopper, halt marketing tasks for that product | 6/18 | 9/27 | 8/16 | 5/10 | 8/8 | 79 | NEW | KEPT |
| **NEW** 13 | Cross-agent dedup: Orchestrator checks for overlapping skill invocations and consolidates | 6/18 | 7/21 | 9/18 | 5/10 | 5/5 | 72 | NEW | KEPT |
| **NEW** 14 | Weekly "What Changed" diff: Strategist reads git log of all projects to detect new features/fixes and auto-generate content topics | 8/24 | 8/24 | 7/14 | 7/14 | 8/8 | 84 | NEW | KEPT |

**Drops:**
- #6 (Merge SEO + Growth Hacker): The cycle 1 results show both agents producing excellent, distinct outputs. The combined SEO+CRO audit format works well as a collaboration pattern, not a merge. Merging would overload one agent and reduce specialization. Score declining.

### Iteration 3 — Final Refinement + 3 New Injections

| # | Proposal | Score | Delta | Status |
|---|----------|-------|-------|--------|
| 1 | CONTEXT-CHAIN handoff mechanism | 87 | +2 | CONVERGED |
| 5 | Pre-flight Check phase in Orchestrator | 86 | +2 | CONVERGED |
| 14 | Weekly "What Changed" diff for auto content topics | 85 | +1 | CONVERGED |
| 2 | Performance Reviewer auto-patches plan | 84 | +1 | CONVERGED |
| 11 | Load-balancing (max 3 tasks/agent/cycle) | 82 | +1 | CONVERGED |
| 12 | Blocker Detection in Orchestrator | 80 | +1 | CONVERGED |
| 7 | Explicit I/O contracts in agent prompts | 78 | +1 | CONVERGED |
| 3 | `[DOMAIN]` placeholder convention | 73 | +2 | CONVERGED |
| 13 | Cross-agent skill dedup | 72 | 0 | CONVERGED |
| 4 | Split Social Media into sub-agents | 55 | +1 | KEPT (low priority) |
| **NEW** 15 | Add "Publish Gate" — no content goes live until custom domain is confirmed | 7/21, 8/24, 7/14, 5/10, 6/6 = 75 | NEW | KEPT |
| **NEW** 16 | Strategist produces a "Product Readiness Matrix" each week showing which products can receive traffic | 8/24, 8/24, 7/14, 7/14, 7/7 = 83 | NEW | KEPT |
| **NEW** 17 | Add analytics-tracking audit to SEO Specialist's standard audit template | 7/21, 6/18, 8/16, 7/14, 5/5 = 74 | NEW | KEPT |

**Convergence achieved:** Top 5 stable across iterations 2 and 3. Outputting final results.

---

## Top 10 Improvements to Implement (Ranked by Impact)

### 1. CONTEXT-CHAIN Handoff Mechanism (Score: 87/110)

**Problem:** Agents operate in isolation. The SEO Specialist finds a showstopper (localStorage form) but the Content Creator still drafts a blog post linking to the broken page. The Social Media agent schedules tweets for dates that don't align with the Strategist's plan.

**Solution:** Each agent writes a structured `handoff.md` at the end of its run. The next agent in the pipeline MUST read all prior handoffs before starting.

**Handoff format:**
```markdown
## Handoff — [Agent Name] — [Date]
### Key Findings
- [finding 1]
### Blockers Detected
- [product]: [blocker description] — MARKETING HOLD
### Decisions Made
- [decision + reasoning]
### Assets Produced
- [file path]: [description]
### Dependencies for Next Agent
- [what the next agent needs to know]
```

**Pipeline becomes:** Orchestrator -> Strategist (writes handoff) -> SEO + Growth Hacker parallel (both read Strategist handoff, write own handoffs) -> Content Creator + Social Media parallel (read all prior handoffs) -> Performance Reviewer (reads everything)

**Where to implement:** Add to `orchestrator.md` dispatch logic and add "Read Handoffs" as step 0 in every agent prompt.

---

### 2. Pre-flight Check Phase in Orchestrator (Score: 86/110)

**Problem:** The pipeline ran a full marketing cycle for MentionPulse despite it having a broken waitlist form that collects zero emails. All content produced for MentionPulse is unusable until the form is fixed. This is a wasted cycle.

**Solution:** Add a "Pre-flight Check" phase before DISPATCH in the Orchestrator. For each product, verify:

1. **Form/CTA functional?** — Does the primary conversion action work?
2. **Domain live?** — Is the custom domain configured?
3. **Analytics tracking?** — Is GA4/equivalent installed?
4. **Core pages loading?** — No 500 errors, no blank pages?

Products that fail pre-flight get tagged `MARKETING_HOLD` and the Orchestrator skips marketing tasks for them (but still runs audits to identify issues).

**Where to implement:** Add between steps 1 (ORIENT) and 2 (DISPATCH) in `orchestrator.md`.

---

### 3. Weekly "What Changed" Auto-Topic Generation (Score: 85/110)

**Problem:** The Strategist creates content topics from scratch each week. Meanwhile, the dev team (Forge) is shipping features, fixing bugs, and making changes that are natural content opportunities — but the Strategist doesn't know about them.

**Solution:** At the start of each weekly planning cycle, the Strategist reads the git log of all project repos to detect:
- New features shipped
- Bugs fixed (potential "lessons learned" posts)
- Performance improvements
- New pages/routes added

These automatically feed into the content calendar as candidate topics.

**Where to implement:** Add to `strategist.md` under "Weekly Marketing Plan" as a pre-planning step. Add git log paths for each project to `BRAND-CONTEXT.md`.

---

### 4. Performance Reviewer Auto-Patches the Plan (Score: 84/110)

**Problem:** The Performance Reviewer produces excellent recommendations (20 prioritized action items in cycle 1) but they sit in a report file. Nobody reads them into the next cycle automatically. The MARKETING-PLAN.md KPI "Actual" columns are never filled in.

**Solution:** The Performance Reviewer's final step is to:
1. Update `MARKETING-PLAN.md` KPI actuals
2. Append completed tasks to `agents/TASKS.md` Done section
3. Write new recommended tasks to `agents/TASKS.md` Up Next section
4. Flag any plan adjustments (e.g., "Thursday keyword research is redundant — SEO audit already covered it")

This creates a true closed loop: Performance Reviewer -> TASKS.md + MARKETING-PLAN.md -> Orchestrator reads updated files -> next cycle is informed.

**Where to implement:** Add "Plan Update" as step 5 in `performance-reviewer.md`, after recommendations.

---

### 5. Strategist Product Readiness Matrix (Score: 83/110)

**Problem:** The pipeline treats all products equally, but they're at different stages. MentionPulse can't receive traffic (broken form). AskDash can't be indexed (SPA rendering). BrandNamer is in development. Yet agents draft content for all of them.

**Solution:** The Strategist produces a weekly "Product Readiness Matrix" that gates which marketing activities are appropriate per product:

```markdown
| Product | Can Receive Traffic? | Can Be Indexed? | Has Working CTA? | Marketing Level |
|---------|---------------------|-----------------|-------------------|-----------------|
| MentionPulse | No (no domain) | Partial | No (form broken) | AUDIT ONLY |
| LearnFlow | No (no domain) | Yes | Yes | CONTENT PREP |
| BrandNamer | No (in dev) | Yes | Yes | CONTENT PREP |
| LinkDrop | No (in dev) | N/A | N/A | SKIP |
```

Marketing Levels:
- **FULL** — All agents active, content published
- **CONTENT PREP** — Draft content, build assets, don't publish
- **AUDIT ONLY** — SEO/CRO audits to prep for launch
- **SKIP** — Not ready for any marketing attention

**Where to implement:** Add to `strategist.md` as a required output of the weekly plan. Add to `orchestrator.md` as a dispatch filter.

---

### 6. Load-Balancing: Max 3 Agent Tasks Per Cycle (Score: 82/110)

**Problem:** Wednesday's cycle 1 assigned 4+ tasks to the SEO Specialist alone (audit MentionPulse, audit LearnFlow, Twitter content plan indirectly). The daily report flagged this overload explicitly.

**Solution:** The Orchestrator enforces a hard limit: no agent receives more than 3 tasks per cycle. If a day has more tasks than agents can handle:
1. Prioritize by the Product Readiness Matrix
2. Defer lowest-priority tasks to the next day
3. Log the deferral in the daily report

**Where to implement:** Add to `orchestrator.md` under DISPATCH rules.

---

### 7. Blocker Detection and Auto-Hold (Score: 80/110)

**Problem:** When the Growth Hacker discovered the MentionPulse localStorage showstopper, it was logged in the CRO audit but had no automatic effect on the pipeline. The Content Creator still wrote a blog post for MentionPulse that can't be published.

**Solution:** Any agent that discovers a SHOWSTOPPER or CRITICAL issue must tag it in a standardized format:

```
BLOCKER: [product] — [description] — [who can fix it]
```

The Orchestrator scans all outputs for `BLOCKER:` tags. Any product with an active blocker is automatically set to `AUDIT ONLY` in the next cycle until the blocker is resolved.

**Where to implement:** Add blocker format to all agent prompts. Add blocker scanning to `orchestrator.md` step 3 (REVIEW).

---

### 8. Explicit I/O Contracts in Agent Prompts (Score: 78/110)

**Problem:** Agent prompts describe what they should do but don't clearly specify what files they read and what files they produce. This leads to inconsistency — the SEO Specialist produces `seo-audit-both.md` (combining two products) while the Growth Hacker produces `cro-audit-both.md` separately, and then they collaborate on `audit-askdash.md` with a different naming convention.

**Solution:** Add explicit Input/Output sections to every agent prompt:

```markdown
## Inputs (read before starting)
1. `BRAND-CONTEXT.md` — product context (REQUIRED)
2. `pipeline-runs/<date>/handoff-*.md` — all prior agent handoffs (REQUIRED)
3. `MARKETING-PLAN.md` — today's task (REQUIRED)

## Outputs (write when done)
1. `pipeline-runs/<date>/[task-type]-[product].md` — main deliverable
2. `pipeline-runs/<date>/handoff-[agent-name].md` — handoff for next agents
```

**Naming convention:** `[task-type]-[product].md` always. No combining products in one file unless explicitly a cross-product analysis.

**Where to implement:** Add I/O sections to all 6 agent `.md` files.

---

### 9. `[DOMAIN]` Placeholder Convention (Score: 73/110)

**Problem:** The blog post links to `mentionpulse-app.vercel.app` (staging URL). Social posts reference staging URLs. If any content is accidentally published, it drives traffic to staging.

**Solution:** All agent prompts must include this rule:

> **URL Rule:** Never use staging URLs in any content. Use `[MENTIONPULSE_URL]`, `[LEARNFLOW_URL]`, `[BRANDNAMER_URL]`, `[LINKDROP_URL]` placeholders. The Orchestrator replaces these with production URLs at publish time. If no production URL exists, the content stays in draft status.

**Where to implement:** Add to `BRAND-CONTEXT.md` (so all agents see it), and reinforce in `content-creator.md` and `social-media.md`.

---

### 10. Analytics Tracking Audit in Standard Template (Score: 74/110)

**Problem:** No audit verified whether Google Analytics, conversion tracking, or UTM infrastructure exists. The Performance Reviewer can't do its job without analytics data, but nobody checks if analytics is even installed.

**Solution:** Add "Analytics & Tracking" as a required section in the SEO Specialist's audit template:

```markdown
## Analytics & Tracking
- [ ] Google Analytics 4 installed and receiving data
- [ ] Conversion events configured (signup, waitlist, purchase)
- [ ] UTM parameter strategy defined
- [ ] Google Search Console connected
- [ ] Bing Webmaster Tools connected
- [ ] Social pixel/tracking (if applicable)
```

**Where to implement:** Add to `seo-specialist.md` under "Weekly SEO Audit" task type.

---

## Specific Edits to Each Agent File

### `agents/orchestrator/orchestrator.md`

**Add after step 1 (ORIENT), before step 2 (DISPATCH):**

```markdown
### 1.5. PRE-FLIGHT CHECK — Is each product ready for marketing?

Before dispatching any marketing tasks, verify each product's readiness:

For each product in BRAND-CONTEXT.md:
1. Check the Product Readiness Matrix in MARKETING-PLAN.md
2. Scan prior pipeline-runs for unresolved BLOCKER tags
3. Assign a marketing level:
   - FULL — domain live, CTA works, analytics installed → all agents active
   - CONTENT PREP — not live yet but buildable → draft content, don't publish
   - AUDIT ONLY — known showstoppers → SEO/CRO audits only
   - SKIP — too early for any marketing attention

Only dispatch tasks appropriate for each product's marketing level.
```

**Add to step 2 (DISPATCH):**

```markdown
#### Load Balancing
- Maximum 3 tasks per agent per cycle
- If more tasks exist, prioritize by Product Readiness Matrix (FULL > CONTENT PREP > AUDIT ONLY)
- Defer overflow tasks to next cycle, log deferrals
```

**Add to step 3 (REVIEW):**

```markdown
#### Blocker Scanning
After reading all agent outputs, scan for `BLOCKER:` tags:
- Any product with a new BLOCKER is automatically set to AUDIT ONLY for next cycle
- Add the fix task to agents/TASKS.md as [Forge] with CRITICAL priority
- Log the blocker in the daily report
```

**Add to step 2 (DISPATCH), handoff instruction:**

```markdown
#### Context Chain
Every agent MUST:
1. Read ALL `pipeline-runs/<date>/handoff-*.md` files before starting work
2. Write `pipeline-runs/<date>/handoff-[agent-name].md` when done

The Orchestrator dispatches agents in this order:
1. Strategist (reads prior cycle's performance report)
2. SEO Specialist + Growth Hacker (parallel — read Strategist handoff)
3. Content Creator + Social Media (parallel — read all prior handoffs)
4. Performance Reviewer (reads all outputs + all handoffs)
```

---

### `agents/strategist/strategist.md`

**Add after "What You Receive":**

```markdown
## Pre-Planning: What Changed This Week?

Before writing the weekly plan, check what the dev team shipped:
- Read git logs of all project repos for the past 7 days
- Note: new features, bug fixes, new pages, performance improvements
- Auto-generate 2-3 content topic candidates from recent changes
- Add these to the Content Topics section of the weekly plan

Project repo locations:
- MentionPulse: `C:\Users\Adam\Desktop\Claude\mentionpulse`
- LearnFlow: `C:\Users\Adam\Desktop\Claude\learnflow`
- BrandNamer: `C:\Users\Adam\Desktop\Claude\brandnamer`
- LinkDrop: `C:\Users\Adam\Desktop\Claude\linkdrop`
```

**Add new required output to "Weekly Marketing Plan":**

```markdown
### Product Readiness Matrix (required)

Include this table in every weekly plan:

| Product | Domain Live? | CTA Works? | Analytics? | Unresolved Blockers? | Marketing Level |
|---------|-------------|-----------|------------|---------------------|-----------------|
| [each product] | Y/N | Y/N | Y/N | List or "None" | FULL/CONTENT PREP/AUDIT ONLY/SKIP |

This matrix gates all downstream agent work for the week.
```

**Add to outputs:**

```markdown
## Outputs
1. Updated `MARKETING-PLAN.md`
2. `pipeline-runs/<date>/strategy-weekly-plan.md` (if weekly plan cycle)
3. `pipeline-runs/<date>/handoff-strategist.md` (ALWAYS)
```

---

### `agents/content-creator/content-creator.md`

**Add to "Before Writing ANYTHING":**

```markdown
4. Read ALL `pipeline-runs/<date>/handoff-*.md` files for context
5. Check the Product Readiness Matrix — only draft content for products at CONTENT PREP or FULL level
6. Check for BLOCKER tags — do not write promotional content for products with active blockers
```

**Add URL rule:**

```markdown
## URL Rule
NEVER use staging URLs in any content. Use these placeholders:
- `[MENTIONPULSE_URL]` — MentionPulse production URL
- `[LEARNFLOW_URL]` — LearnFlow production URL
- `[BRANDNAMER_URL]` — BrandNamer production URL
- `[LINKDROP_URL]` — LinkDrop production URL
- `[TWITTER_URL]` — Shaydee Twitter profile
- `[BLOG_URL]` — Blog base URL

The Orchestrator replaces these at publish time. If no production URL exists, content stays in draft.
```

**Add to outputs:**

```markdown
## Outputs
1. `pipeline-runs/<date>/[content-type]-[product]-[slug].md` — main deliverable
2. `pipeline-runs/<date>/handoff-content-creator.md` — handoff for downstream agents
```

---

### `agents/seo-specialist/seo-specialist.md`

**Add to "Weekly SEO Audit" section:**

```markdown
### Analytics & Tracking Check (required in every audit)
- [ ] Google Analytics 4 installed and receiving data
- [ ] Conversion events configured (signup, waitlist, purchase)
- [ ] UTM parameter strategy defined
- [ ] Google Search Console connected
- [ ] Bing Webmaster Tools connected
- [ ] Social tracking pixels installed (if applicable)
- [ ] Event tracking for key user actions (form submit, CTA click, scroll depth)

If analytics is NOT installed, flag as BLOCKER:
```
BLOCKER: [product] — No analytics tracking installed. Cannot measure marketing effectiveness. — [Forge]
```
```

**Add handoff output:**

```markdown
## Outputs
1. `pipeline-runs/<date>/seo-audit-[product].md` — one file per product (do not combine)
2. `pipeline-runs/<date>/handoff-seo-specialist.md` — handoff for downstream agents
```

---

### `agents/social-media/social-media.md`

**Add to top of "What You Receive":**

```markdown
- `pipeline-runs/<date>/handoff-*.md` — all prior agent handoffs (READ FIRST)
```

**Add URL rule (same as Content Creator):**

```markdown
## URL Rule
NEVER use staging URLs in any social content. Use `[PRODUCT_URL]` placeholders. See BRAND-CONTEXT.md for the full list. The Orchestrator replaces these at publish time.
```

**Add schedule alignment rule:**

```markdown
## Schedule Alignment
All scheduled post dates MUST align with the dates in MARKETING-PLAN.md. If the Strategist's plan says Twitter content starts on Day X, your schedule starts on Day X. Read the handoff-strategist.md to confirm dates.
```

**Add handoff output:**

```markdown
## Outputs
1. `pipeline-runs/<date>/social-[platform].md` or `social-content-plan.md`
2. `pipeline-runs/<date>/handoff-social-media.md`
```

---

### `agents/growth-hacker/growth-hacker.md`

**Add blocker format instruction:**

```markdown
## Blocker Reporting
If you discover a SHOWSTOPPER or CRITICAL issue during any audit, tag it:
```
BLOCKER: [product] — [description] — [Forge]
```
This automatically triggers a marketing hold on that product in the next cycle.
```

**Add handoff output:**

```markdown
## Outputs
1. `pipeline-runs/<date>/cro-audit-[product].md` — one file per product
2. `pipeline-runs/<date>/handoff-growth-hacker.md`
```

---

### `agents/performance-reviewer/performance-reviewer.md`

**Add as step 5 (after "Recommendations for Next Cycle"):**

```markdown
### 5. Close the Loop — Update Pipeline State

After producing your report, you MUST update these files:

#### a. Update MARKETING-PLAN.md
- Fill in KPI "Actual" column with real numbers from this cycle
- Mark completed content calendar items as "Done"
- Add notes on any schedule changes needed

#### b. Update agents/TASKS.md
- Move completed tasks from "In Progress" to "Done" with one-line summary
- Add recommended tasks from your report to "Up Next" with agent assignment
- Mark any tasks blocked by a BLOCKER tag

#### c. Write Cycle Summary
Add to the bottom of your report:
```markdown
## Cycle State Update
- MARKETING-PLAN.md updated: [yes/no]
- TASKS.md updated: [yes/no]
- Blockers active: [list or "none"]
- Products on marketing hold: [list or "none"]
- Next cycle's top priority: [one sentence]
```

This ensures the Orchestrator has a clean, updated state file for the next cycle.
```

---

## Pipeline Flow Changes

### Current Flow
```
Orchestrator reads plan → dispatches all agents (loosely ordered) → Performance Reviewer reviews → cycle ends
```

### Recommended Flow
```
Orchestrator
  ├── 1. ORIENT — read MARKETING-PLAN.md, TASKS.md, last report
  ├── 1.5 PRE-FLIGHT — product readiness check, blocker scan
  ├── 2. DISPATCH (phased):
  │     Phase A: Strategist (writes handoff)
  │     Phase B: SEO Specialist + Growth Hacker (parallel, read handoff)
  │     Phase C: Content Creator + Social Media (parallel, read all handoffs)
  │     Phase D: Performance Reviewer (reads everything, updates plan + TASKS.md)
  ├── 3. REVIEW — Orchestrator reads Performance Reviewer output
  ├── 4. BLOCKER CHECK — scan for new BLOCKER tags, update product readiness
  └── 5. REPORT — daily summary with next cycle's queue
```

### Key Differences
1. **Phased dispatch** instead of all-at-once — ensures downstream agents have upstream context
2. **Pre-flight check** prevents wasted work on products that can't receive traffic
3. **Performance Reviewer closes the loop** by updating MARKETING-PLAN.md and TASKS.md
4. **Blocker detection** auto-holds products with showstoppers
5. **Handoff chain** ensures agents share context without human coordination

---

## New Skills or Components to Create

### 1. No new agents needed

The current 6-agent structure is correct. The cycle 1 results show every agent delivering high-quality output. The problem is coordination, not capability. All improvements are to the coordination layer (Orchestrator, handoffs, readiness matrix).

### 2. New file: `pipeline-runs/<date>/handoff-[agent].md`

Template for all agents. Not a skill — a coordination artifact.

### 3. New section in BRAND-CONTEXT.md: URL Placeholders

```markdown
## URL Placeholders (for use in all content)

| Placeholder | Current Value | Status |
|-------------|---------------|--------|
| `[MENTIONPULSE_URL]` | mentionpulse-app.vercel.app | Staging — DO NOT PUBLISH |
| `[LEARNFLOW_URL]` | learnflow-sepia.vercel.app | Staging — DO NOT PUBLISH |
| `[BRANDNAMER_URL]` | — | In development |
| `[LINKDROP_URL]` | — | In development |
| `[TWITTER_URL]` | — | Not created yet |
| `[BLOG_URL]` | — | Not created yet |

When a product gets its production domain, update this table. The Orchestrator uses this table to replace placeholders at publish time.
```

### 4. Skill reassignment: Remove `content-strategy` from SEO Specialist

`content-strategy` is currently assigned to both Content Creator and SEO Specialist. The SEO Specialist should focus on keyword research and technical SEO; content strategy decisions should live with the Content Creator and Strategist. Remove it from `seo-specialist.md` to reduce overlap.

### 5. Skill addition: Add `analytics-tracking` to SEO Specialist

The SEO Specialist already has access to this skill but it's not in their prompt's skill table. Add it explicitly so the analytics tracking audit becomes part of their standard workflow.

---

## Estimated Impact

If all 10 improvements are implemented:

| Criterion | Current | Projected | Improvement |
|-----------|---------|-----------|-------------|
| Output quality | 24/30 | 27/30 | +3 (placeholder URLs, handoff context prevents misaligned content) |
| Autonomy | 15/30 | 25/30 | +10 (closed feedback loop, auto-hold on blockers, plan auto-updates) |
| Efficiency | 10/20 | 17/20 | +7 (load balancing, phased dispatch, no wasted content for blocked products) |
| Coverage | 12/20 | 16/20 | +4 (readiness matrix ensures right coverage level per product, analytics audit) |
| Adaptability | 3/10 | 7/10 | +4 (Performance Reviewer patches plan, git log auto-topics, blocker adaptation) |
| **TOTAL** | **64/110** | **92/110** | **+28 points (+44%)** |

---

## Implementation Priority

| Order | Change | Effort | Files to Edit |
|-------|--------|--------|---------------|
| 1 | Add Pre-flight Check to Orchestrator | 15 min | `orchestrator.md` |
| 2 | Add handoff format to all agent prompts | 30 min | All 6 agent `.md` files |
| 3 | Add Product Readiness Matrix to Strategist | 10 min | `strategist.md`, `orchestrator.md` |
| 4 | Add Performance Reviewer plan-update step | 15 min | `performance-reviewer.md` |
| 5 | Add URL placeholder convention | 15 min | `BRAND-CONTEXT.md`, `content-creator.md`, `social-media.md` |
| 6 | Add blocker detection format | 10 min | `orchestrator.md`, `growth-hacker.md`, `seo-specialist.md` |
| 7 | Add load-balancing rule | 5 min | `orchestrator.md` |
| 8 | Add I/O contracts to agent prompts | 20 min | All 6 agent `.md` files |
| 9 | Add analytics audit to SEO template | 10 min | `seo-specialist.md` |
| 10 | Add git log pre-planning to Strategist | 10 min | `strategist.md`, `BRAND-CONTEXT.md` |

**Total estimated effort: ~2.5 hours**

---

## Autonomous Decisions Made

1. **Did not recommend splitting Social Media into per-platform sub-agents.** The current combined agent with platform personas works well enough. Splitting adds orchestration complexity for marginal quality gain. Revisit when posting volume exceeds 5 posts/day/platform.

2. **Did not recommend merging SEO Specialist and Growth Hacker.** The cycle 1 combined audit format works well as a collaboration pattern. Both agents produce distinct, high-quality outputs in their domains.

3. **Did not recommend adding new agents (e.g., Paid Media, PR).** All products are pre-revenue and pre-launch. Paid media and PR are premature. Revisit after first product reaches 1,000 monthly visitors.

4. **Chose file-based handoffs over a shared state database.** File-based coordination fits the existing architecture (agents read/write markdown files). A database would add infrastructure complexity with no clear benefit at this scale.

5. **Prioritized autonomy and efficiency improvements over coverage.** The agents already produce excellent content (A- average). The biggest ROI is in reducing wasted work and closing the feedback loop, not expanding to more channels.

---

```
AutoResearch: Pipeline Optimization | autoresearch/shaydee-pipeline-2026-03-19
Iterations: 3 (converged: yes) | Candidates: 17 scored, 10 winners | Baseline: 64 → Projected: 92 (+44%)
```
