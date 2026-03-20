# Shaydee Marketing — Autonomous Marketing Agent

## What This Is

A marketing-focused autonomous agent loop that runs daily on a schedule. It uses Claude Code with specialized marketing agents and skills to execute marketing tasks for your live projects without manual intervention.

## Architecture

```
Task Scheduler (hourly/daily)
  → Claude Code CLI
    → Marketing Orchestrator reads MARKETING-PLAN.md
      → Dispatches to specialized agents:
         Strategist    — weekly planning, competitive intel, positioning
         Content Creator — blog posts, landing pages, email sequences
         SEO Specialist  — audits, keyword research, programmatic SEO, schema markup
         Social Media    — Twitter/X, LinkedIn, Reddit, Instagram content
         Growth Hacker   — CRO, A/B tests, referral programs, viral loops
         Performance Reviewer — analytics, attribution, reporting
      → Each agent writes output to pipeline-runs/<date>/
      → Performance Reviewer reads outputs + analytics → feeds back into next cycle
```

## Projects Being Marketed

| Project | Status | URL |
|---------|--------|-----|
| MentionPulse | Staging | mentionpulse-app.vercel.app |
| LearnFlow | Staging | learnflow-sepia.vercel.app |
| BrandNamer | In Development | — |
| LinkDrop | In Development | — |

## Commands

```bash
# Run the full marketing cycle once
claude --system-prompt "C:\Users\Adam\Desktop\Shaydee Marketing\agents\orchestrator\orchestrator.md" -p "Run daily marketing cycle"

# Run a specific agent only
claude --system-prompt "C:\Users\Adam\Desktop\Shaydee Marketing\agents\content-creator\content-creator.md" -p "Write a blog post for MentionPulse"

# Run on a loop (72h max)
claude -p "/loop 60m Run daily marketing tasks from MARKETING-PLAN.md"
```

## Skill Sources

Skills are curated from three sources (security-audited, all clean):

| Source | What It Provides | Location |
|--------|-----------------|----------|
| **Shaydee Original** | Vibe marketing, brand voice, UX writing, campaign planning | `agents/*/skills/` (copied) |
| **marketingskills** | 34 skills: CRO, copywriting, SEO, analytics, psychology, pricing | `marketingskills/skills/` |
| **Agency Agents** | Agent personas: Twitter, LinkedIn, Reddit, Growth Hacker, Paid Media | `agency-agents/marketing/` |

## Daily Cycle

The orchestrator runs this sequence each cycle:

1. **Check** — Read MARKETING-PLAN.md for today's scheduled tasks
2. **Execute** — Dispatch tasks to the right agent (content → Content Creator, SEO → SEO Specialist, etc.)
3. **Review** — Performance Reviewer checks analytics and outputs a daily report
4. **Plan** — Update MARKETING-PLAN.md with next cycle's tasks based on what worked

## Files

| File | Purpose |
|------|---------|
| `MARKETING-PLAN.md` | Weekly marketing plan with daily task slots |
| `BRAND-CONTEXT.md` | Product marketing context (shared across all agents) |
| `agents/TASKS.md` | Agent dispatch queue |
| `pipeline-runs/<date>/` | Daily output artifacts |
| `config/schedule.xml` | Windows Task Scheduler config |
