# Product Marketing Context

This file is the foundation for all marketing agents. Every agent reads this before doing any work. Keep it updated as products evolve.

---

## Products

### MentionPulse
- **What it does:** Monitors Reddit for keyword mentions and sends daily email digests with sentiment tagging
- **Target audience:** SaaS founders, indie hackers, marketers who want to know when people talk about their product/niche on Reddit
- **Pain point:** Manually searching Reddit is tedious and you miss conversations where potential customers are asking for exactly what you built
- **Value prop:** Never miss a Reddit mention again — get a daily digest of every conversation that matters to your product
- **Pricing:** TBD (free tier + paid)
- **Stage:** Staging (mentionpulse-app.vercel.app)
- **Competitors:** F5Bot (free, basic), Syften (paid), Google Alerts (no Reddit), Mention.com (expensive)

### LearnFlow
- **What it does:** AI-powered wizard that recommends the best no-code tools based on your specific needs
- **Target audience:** Non-technical founders, small business owners, solopreneurs who want to build without coding
- **Pain point:** There are hundreds of no-code tools and it's overwhelming to pick the right one for your specific use case
- **Value prop:** Answer 8 simple questions, get a personalized no-code tool recommendation powered by AI
- **Pricing:** Free
- **Stage:** Staging (learnflow-sepia.vercel.app)
- **Competitors:** G2, Capterra (reviews, not recommendations), NoCodeDevs (community, not AI)

### BrandNamer
- **What it does:** AI-powered product naming with domain availability checking
- **Target audience:** Founders, marketers, anyone launching a new product or company
- **Pain point:** Coming up with a good name that has an available domain is a frustrating, time-consuming process
- **Value prop:** Get creative name suggestions with instant domain availability — powered by AI
- **Pricing:** Free (affiliate revenue from domain registrars)
- **Stage:** In development
- **Repo:** `C:\Users\Adam\Desktop\Projects\BrandNamer`

### PromptPacks
- **What it does:** Curated prompt packs for specific use cases
- **Target audience:** AI power users, marketers, developers who want ready-to-use prompt templates
- **Pain point:** Writing effective prompts from scratch is trial-and-error
- **Value prop:** Get battle-tested prompt collections for your specific workflow
- **Stage:** In development
- **Repo:** `C:\Users\Adam\Desktop\Projects\PromptPacks`

### AskDash
- **What it does:** AI-powered dashboard and analytics tool
- **Target audience:** Founders and small teams who need quick data insights
- **Pain point:** Setting up analytics dashboards is complex and time-consuming
- **Value prop:** Ask questions about your data in plain English, get instant visual answers
- **Stage:** Feature-complete, awaiting domain + deployment
- **Repo:** `C:\Users\Adam\Desktop\Projects\AskDash`

### LinkDrop
- **What it does:** Zero-friction link-in-bio page generator — no signup, no account needed
- **Target audience:** Content creators, freelancers, small businesses who want a simple link-in-bio page
- **Pain point:** Linktree requires an account, has ads on free tier, and is overused
- **Value prop:** Fill one form, get a shareable link-in-bio page instantly — no signup required
- **Pricing:** Free
- **Stage:** In development

---

## URL Placeholders (for use in all content)

| Placeholder | Current Value | Status |
|-------------|---------------|--------|
| `[MENTIONPULSE_URL]` | mentionpulse-app.vercel.app | Staging — DO NOT PUBLISH |
| `[LEARNFLOW_URL]` | learnflow-sepia.vercel.app | Staging — DO NOT PUBLISH |
| `[BRANDNAMER_URL]` | — | In development |
| `[LINKDROP_URL]` | — | In development |
| `[PROMPTPACKS_URL]` | — | In development |
| `[ASKDASH_URL]` | — | Awaiting domain |
| `[TWITTER_URL]` | — | Not created yet |
| `[BLOG_URL]` | — | Not created yet |

When a product gets its production domain, update this table. The Orchestrator uses this table to replace placeholders at publish time. **NEVER use staging URLs in any content — always use placeholders.**

## Project Repo Locations (for git log reading)

| Project | Repo Path |
|---------|-----------|
| MentionPulse | `C:\Users\Adam\Desktop\Claude\mentionpulse` |
| LearnFlow | `C:\Users\Adam\Desktop\Claude\learnflow` |
| BrandNamer | `C:\Users\Adam\Desktop\Projects\BrandNamer` |
| PromptPacks | `C:\Users\Adam\Desktop\Projects\PromptPacks` |
| AskDash | `C:\Users\Adam\Desktop\Projects\AskDash` |
| LinkDrop | `C:\Users\Adam\Desktop\Claude\linkdrop` |

---

## Brand Voice

- **Tone:** Friendly, direct, no-BS. Like a smart friend who happens to know marketing.
- **Do:** Use clear language, short sentences, specific examples, humor when natural
- **Don't:** Use jargon, buzzwords, corporate speak, or hype language ("revolutionary", "game-changing")
- **Personality:** Helpful indie hacker, not polished enterprise brand

## Target Audience (across all products)

- **Primary:** Solo founders, indie hackers, solopreneurs building side projects or small businesses
- **Secondary:** Small marketing teams (1-3 people) at early-stage startups
- **Psychographics:** Resourceful, time-poor, prefer tools that just work, skeptical of big promises, active on Twitter/X, Reddit, Hacker News, Product Hunt

## Positioning

All products share a common positioning: **free or affordable developer/founder tools that solve one problem well**. No bloat, no enterprise pricing, no vendor lock-in.

---

## Content Pillars

1. **Building in public** — sharing the journey of building these products
2. **Tool recommendations** — honest reviews and comparisons of tools for founders
3. **Growth tactics** — practical marketing/growth advice for solo founders
4. **Product updates** — changelogs, new features, behind-the-scenes

## Active Channels

- Twitter/X (primary — indie hacker community)
- Reddit (r/SideProject, r/startups, r/Entrepreneur, r/nocode, r/SaaS)
- LinkedIn (professional reach, B2B angle)
- Product Hunt (launches)
