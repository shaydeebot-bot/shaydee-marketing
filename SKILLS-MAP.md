# Skills Map — Curated Hybrid Set

This documents which skills each agent uses and where they come from. Skills are loaded from their source repos (not copied) to stay up-to-date.

## Skill Sources

| Code | Source | Path |
|------|--------|------|
| **S** | Shaydee Original | `../Shaydee agent - TESTING/agents/*/skills/` |
| **M** | marketingskills | `marketingskills/skills/` |
| **A** | Agency Agents | `agency-agents/marketing/` |

## Overlap Resolution

Where skills overlapped, here's how they were resolved:

| Domain | S (Shaydee) | M (marketingskills) | A (Agency Agents) | Winner | Reason |
|--------|------------|--------------------|--------------------|--------|--------|
| **SEO Audit** | 140 lines, checklist | 413 lines, comprehensive | 280 lines, persona | **M** | 3x deeper, actionable frameworks |
| **Email Sequence** | 124 lines, type matrix | 311 lines, scenario-specific | — | **Hybrid** | S sequence types + M scenario templates |
| **Copywriting** | 165 lines (content-creation) | 253 lines (copywriting) | 54 lines, persona | **M** | Conversion-focused methodology |
| **Social Content** | Part of content-creation | 279 lines, dedicated | Per-platform personas | **M + A** | M for methodology, A for platform expertise |
| **Campaign Planning** | 207 lines, ongoing campaigns | 354 lines, product launches | — | **Both** | Different use cases (ongoing vs launch) |
| **Analytics** | 260 lines, reporting | 310 lines, implementation | — | **Hybrid** | S reporting + M implementation |
| **Competitive** | 235 lines, research | 257 lines, SEO pages | — | **Both** | S for intel, M for content |
| **Brand Voice** | S only | — | — | **S** | Only source |
| **Vibe Marketing** | S only (780 lines) | — | — | **S** | Unique direct-response methodology |
| **UX Writing** | S only | — | — | **S** | Only source for microcopy |

## Agent → Skill Assignments

### Content Creator
| Skill | Source | Path |
|-------|--------|------|
| copywriting | M | `marketingskills/skills/copywriting/` |
| copy-editing | M | `marketingskills/skills/copy-editing/` |
| email-sequence | M | `marketingskills/skills/email-sequence/` |
| content-strategy | M | `marketingskills/skills/content-strategy/` |
| social-content | M | `marketingskills/skills/social-content/` |
| lead-magnets | M | `marketingskills/skills/lead-magnets/` |
| cold-email | M | `marketingskills/skills/cold-email/` |
| marketing-psychology | M | `marketingskills/skills/marketing-psychology/` |
| vibe-marketing | S | `../Shaydee agent - TESTING/agents/hype/skills/anthropic-skills--vibe-marketing/` |
| brand-voice | S | `../Shaydee agent - TESTING/agents/hype/skills/marketing--brand-voice/` |

### SEO Specialist
| Skill | Source | Path |
|-------|--------|------|
| seo-audit | M | `marketingskills/skills/seo-audit/` |
| ai-seo | M | `marketingskills/skills/ai-seo/` |
| programmatic-seo | M | `marketingskills/skills/programmatic-seo/` |
| schema-markup | M | `marketingskills/skills/schema-markup/` |
| site-architecture | M | `marketingskills/skills/site-architecture/` |
| competitor-alternatives | M | `marketingskills/skills/competitor-alternatives/` |
| content-strategy | M | `marketingskills/skills/content-strategy/` |

### Social Media
| Skill | Source | Path |
|-------|--------|------|
| social-content | M | `marketingskills/skills/social-content/` |
| twitter-engager | A | `agency-agents/marketing/marketing-twitter-engager.md` |
| linkedin-creator | A | `agency-agents/marketing/marketing-linkedin-content-creator.md` |
| reddit-builder | A | `agency-agents/marketing/marketing-reddit-community-builder.md` |
| instagram-curator | A | `agency-agents/marketing/marketing-instagram-curator.md` |
| marketing-psychology | M | `marketingskills/skills/marketing-psychology/` |

### Growth Hacker
| Skill | Source | Path |
|-------|--------|------|
| page-cro | M | `marketingskills/skills/page-cro/` |
| signup-flow-cro | M | `marketingskills/skills/signup-flow-cro/` |
| onboarding-cro | M | `marketingskills/skills/onboarding-cro/` |
| form-cro | M | `marketingskills/skills/form-cro/` |
| popup-cro | M | `marketingskills/skills/popup-cro/` |
| paywall-upgrade-cro | M | `marketingskills/skills/paywall-upgrade-cro/` |
| ab-test-setup | M | `marketingskills/skills/ab-test-setup/` |
| referral-program | M | `marketingskills/skills/referral-program/` |
| free-tool-strategy | M | `marketingskills/skills/free-tool-strategy/` |
| pricing-strategy | M | `marketingskills/skills/pricing-strategy/` |
| churn-prevention | M | `marketingskills/skills/churn-prevention/` |
| marketing-ideas | M | `marketingskills/skills/marketing-ideas/` |
| launch-strategy | M | `marketingskills/skills/launch-strategy/` |

### Strategist
| Skill | Source | Path |
|-------|--------|------|
| competitive-analysis | S | `../Shaydee agent - TESTING/agents/hype/skills/marketing--competitive-analysis/` |
| competitive-brief | S | `../Shaydee agent - TESTING/agents/scout/skills/marketing--competitive-brief/` |
| competitive-intelligence | S | `../Shaydee agent - TESTING/agents/scout/skills/sales--competitive-intelligence/` |
| account-research | S | `../Shaydee agent - TESTING/agents/scout/skills/sales--account-research/` |
| autoresearch | S | `../Shaydee agent - TESTING/agents/scout/skills/scout--autoresearch/` |
| campaign-planning | S | `../Shaydee agent - TESTING/agents/hype/skills/marketing--campaign-planning/` |
| launch-strategy | M | `marketingskills/skills/launch-strategy/` |
| brand-voice | S | `../Shaydee agent - TESTING/agents/hype/skills/marketing--brand-voice/` |
| marketing-ideas | M | `marketingskills/skills/marketing-ideas/` |
| product-marketing-context | M | `marketingskills/skills/product-marketing-context/` |

### Performance Reviewer
| Skill | Source | Path |
|-------|--------|------|
| performance-analytics | S | `../Shaydee agent - TESTING/agents/hype/skills/marketing--performance-analytics/` |
| analytics-tracking | M | `marketingskills/skills/analytics-tracking/` |
| ab-test-setup | M | `marketingskills/skills/ab-test-setup/` |

## Totals

- **34 unique skills** assigned across 6 agents
- **19 from marketingskills** (M) — CRO, copywriting, SEO, analytics, psychology, pricing
- **9 from Shaydee** (S) — vibe marketing, brand voice, competitive intel, campaign planning
- **4 from Agency Agents** (A) — platform-specific social media personas
- **2 kept from both** (different use cases, not duplicates)
