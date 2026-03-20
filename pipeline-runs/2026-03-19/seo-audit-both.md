# SEO Audit — MentionPulse & LearnFlow

**Date:** March 19, 2026
**Auditor:** SEO Specialist Agent (Shaydee Marketing)
**Scope:** Initial pre-launch SEO audit of both staging sites

---

## Table of Contents

1. [MentionPulse SEO Audit](#mentionpulse-seo-audit)
2. [LearnFlow SEO Audit](#learnflow-seo-audit)
3. [Cross-Product Recommendations](#cross-product-recommendations)

---

# MentionPulse SEO Audit

**Staging URL:** https://mentionpulse-app.vercel.app
**Architecture:** Two separate deployments — static landing page (`index.html`) + React SPA app (`frontend/`)

## Overall SEO Grade: D+

The landing page (`index.html` at root) has decent content and structure, but critical SEO fundamentals are missing. The React app (`frontend/`) is a client-side rendered SPA with virtually zero SEO — but that's acceptable since it's a logged-in dashboard, not a public-facing page. The primary concern is the **landing page**, which is the only page that needs to rank.

---

### What's Good (Keep These)

1. **Strong H1 copy** — "Someone on Reddit is talking about your brand right now. Do you know what they're saying?" is compelling and contains relevant keywords naturally.
2. **Semantic HTML structure** — Proper use of `<nav>`, `<section>`, `<footer>`, heading hierarchy (h1 > h2 > h3).
3. **`lang="en"` attribute** — Set on the `<html>` tag.
4. **Viewport meta tag** — Present and correctly configured for mobile.
5. **Rich FAQ section** — 7 well-written FAQ items covering common questions. Excellent for featured snippets and AI search citation.
6. **Social proof elements** — Testimonials, stats (400+ founders, 2.3M+ mentions), pricing — all good trust signals.
7. **Clear CTA structure** — Multiple calls-to-action with descriptive anchor text ("Start Tracking Free").
8. **Mobile-responsive CSS** — Media queries at 768px, 375px, and 1200px breakpoints.
9. **Google Analytics** — GA4 tag (G-JXKZD3YCQE) is installed.
10. **Performance-friendly** — No external CSS frameworks, no heavy JS bundles, inline CSS keeps things fast.

---

### Critical Issues (Fix Before Launch)

#### C1. Missing Meta Description
**Impact: HIGH**
The landing page has no `<meta name="description">` tag. Google will auto-generate one from page content, which is unpredictable and almost always suboptimal.

**Fix:**
```html
<meta name="description" content="Monitor Reddit for brand mentions, competitor activity, and leads. MentionPulse sends daily digests and real-time alerts when anyone talks about your keywords. Free plan available.">
```

#### C2. No Open Graph / Twitter Card Tags
**Impact: HIGH**
When the landing page is shared on Twitter/X, LinkedIn, Reddit, or Slack, it will show a generic preview with no image, no description, and just "MentionPulse" as the title.

**Fix:** Add to `<head>`:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="MentionPulse — Know When Reddit Talks About Your Brand">
<meta property="og:description" content="Monitor Reddit for brand mentions, competitor activity, and leads. Daily digests and real-time alerts. Free plan available.">
<meta property="og:image" content="https://mentionpulse.io/og-image.png">
<meta property="og:url" content="https://mentionpulse.io">
<meta property="og:site_name" content="MentionPulse">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="MentionPulse — Know When Reddit Talks About Your Brand">
<meta name="twitter:description" content="Monitor Reddit for brand mentions, competitor activity, and leads.">
<meta name="twitter:image" content="https://mentionpulse.io/og-image.png">
```

**Action required:** Create a 1200x630 OG image.

#### C3. No Canonical URL
**Impact: MEDIUM-HIGH**
Without a canonical tag, search engines may index the Vercel staging URL, the custom domain, and any query parameter variations as separate pages — splitting ranking signals.

**Fix:**
```html
<link rel="canonical" href="https://mentionpulse.io/">
```

#### C4. No Schema Markup (JSON-LD)
**Impact: MEDIUM-HIGH**
No structured data at all. Missing opportunities for rich results in Google (FAQ rich results, Organization, SoftwareApplication, pricing).

**Fix:** See [Schema Markup Recommendations](#mentionpulse-schema-markup-recommendations) below.

#### C5. No Sitemap or robots.txt
**Impact: MEDIUM**
The landing page is a single page, but a sitemap.xml and robots.txt are still best practice and help with crawl discovery.

**Fix:** Create both files at the domain root.

#### C6. No Favicon Defined on Landing Page
**Impact: LOW-MEDIUM**
The root `index.html` landing page has no favicon link. The React app references `/vite.svg` which is a generic Vite logo — also wrong.

**Fix:**
```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

#### C7. Title Tag is Weak for SEO
**Impact: MEDIUM**
Current title: `MentionPulse -- Know when Reddit talks about your brand`
The em dash renders as `--` (two hyphens) in the source. More importantly, the title doesn't include key search terms like "Reddit monitoring tool" or "Reddit mention alerts."

**Fix:**
```html
<title>MentionPulse — Reddit Monitoring Tool for Brand Mentions & Leads</title>
```

---

### Quick Wins (Easy Improvements, Big Impact)

#### Q1. Add FAQ Schema Markup
The FAQ section already has 7 well-written Q&A pairs. Wrapping them in FAQPage JSON-LD is trivial and can earn rich results in Google, dramatically increasing SERP real estate.

**Estimated effort:** 15 minutes
**Estimated impact:** HIGH — FAQ rich results can increase CTR by 20-50%

#### Q2. Add Internal Anchor Links
The page has sections (How It Works, Use Cases, Pricing, FAQ) but the nav only links to `#` (homepage) and `#how`. Add proper anchor IDs and nav links for all sections.

**Estimated effort:** 10 minutes
**Estimated impact:** MEDIUM — improves UX and enables jump-link rich results

#### Q3. Add Alt Text to Emoji Icons
The page uses emoji characters for icons (not images), so traditional alt text doesn't apply. However, the emoji characters are inside `<span>` elements with no `aria-label`. Screen readers will announce these as meaningless Unicode. Add `role="img"` and `aria-label` attributes.

**Estimated effort:** 15 minutes
**Estimated impact:** LOW-MEDIUM — accessibility improvement, indirect SEO benefit

#### Q4. Add a Blog / Content Section
The site is a single page. A blog at `/blog` with posts targeting long-tail keywords ("how to monitor Reddit mentions," "Reddit brand monitoring guide," "best Reddit monitoring tools 2026") would massively expand the site's keyword footprint.

**Estimated effort:** 2-4 hours (initial setup)
**Estimated impact:** VERY HIGH — content marketing is the primary organic growth lever

#### Q5. Footer Links to Privacy/Terms Are Dead
Both footer links point to `#` — they don't go anywhere. Having actual Privacy Policy and Terms pages is a trust signal for both users and search engines.

**Estimated effort:** 1-2 hours
**Estimated impact:** MEDIUM — trust signal for E-E-A-T

---

### Target Keywords

| Keyword | Intent | Est. Monthly Volume | Difficulty | Priority |
|---------|--------|-------------------|------------|----------|
| reddit monitoring tool | Commercial | 1,200-2,400 | Medium (45) | P1 |
| reddit brand monitoring | Commercial | 600-1,200 | Medium (40) | P1 |
| reddit mention alerts | Commercial | 400-800 | Low (30) | P1 |
| monitor reddit for keywords | Informational/Commercial | 800-1,600 | Medium (35) | P1 |
| reddit social listening | Commercial | 1,000-2,000 | High (55) | P2 |
| reddit competitor monitoring | Commercial | 400-800 | Medium (40) | P2 |
| f5bot alternative | Commercial | 200-500 | Low (20) | P2 |
| syften alternative | Commercial | 100-300 | Low (15) | P2 |
| reddit lead generation tool | Commercial | 300-600 | Medium (35) | P3 |
| track reddit mentions | Informational/Commercial | 500-1,000 | Low (30) | P3 |

**Primary keyword cluster:** "reddit monitoring tool" + variations
**Secondary cluster:** "reddit brand mentions" + "reddit alerts"
**Competitor capture:** "[competitor] alternative" pages

---

### MentionPulse Schema Markup Recommendations

#### 1. FAQPage Schema (PRIORITY 1)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is MentionPulse?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MentionPulse is a Reddit monitoring tool that tracks keywords across all of Reddit and sends you a daily digest of every mention. Set up your keywords once and we handle the rest."
      }
    },
    {
      "@type": "Question",
      "name": "How is this different from Google Alerts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google Alerts misses most Reddit content. MentionPulse monitors Reddit directly, in real time, so you get mentions while they're still active."
      }
    }
    // ... add all 7 FAQ items
  ]
}
```

#### 2. SoftwareApplication Schema (PRIORITY 1)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "MentionPulse",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "Reddit monitoring tool for brand mentions, competitor tracking, and lead generation.",
  "offers": [
    {
      "@type": "Offer",
      "name": "Free",
      "price": "0",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "Starter",
      "price": "19",
      "priceCurrency": "USD",
      "billingIncrement": "P1M"
    },
    {
      "@type": "Offer",
      "name": "Growth",
      "price": "49",
      "priceCurrency": "USD",
      "billingIncrement": "P1M"
    },
    {
      "@type": "Offer",
      "name": "Pro",
      "price": "99",
      "priceCurrency": "USD",
      "billingIncrement": "P1M"
    }
  ]
}
```

#### 3. Organization Schema (PRIORITY 2)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "MentionPulse",
  "url": "https://mentionpulse.io",
  "logo": "https://mentionpulse.io/logo.png",
  "sameAs": []
}
```

#### 4. BreadcrumbList Schema (PRIORITY 3 — when multi-page)
Only needed once there are multiple pages (blog, pricing page, etc.).

---

### Content Gap Analysis vs Competitors

| Content Type | MentionPulse | F5Bot | Syften | Mention.com |
|-------------|-------------|-------|--------|-------------|
| Landing page | Yes | Yes (minimal) | Yes | Yes (enterprise) |
| Blog | NO | No | Yes (8+ posts) | Yes (100+ posts) |
| Comparison pages | NO | No | No | Yes |
| Tutorial/docs | NO | Yes (basic) | Yes | Yes |
| Pricing page (standalone) | Embedded | N/A (free) | Yes | Yes |
| API docs | NO | No | Yes | Yes |
| Changelog | NO | No | No | Yes |
| Case studies | NO | No | No | Yes |
| Free tools/calculators | NO | No | No | No |

**Top Content Gaps to Fill (Priority Order):**
1. **Blog** — Start with 5 foundational posts: "What is Reddit monitoring?", "How to track brand mentions on Reddit", "Reddit vs Google Alerts for brand monitoring", "5 reasons you need Reddit monitoring in 2026", "MentionPulse vs F5Bot vs Syften"
2. **Comparison pages** — "[MentionPulse] vs [F5Bot]", "[MentionPulse] vs [Syften]", "[MentionPulse] vs [Google Alerts]"
3. **Help docs / Getting started guide** — Doubles as SEO content
4. **Use case pages** — Dedicated pages for each use case (brand monitoring, lead generation, competitor monitoring, reputation management)

---
---

# LearnFlow SEO Audit

**Staging URL:** https://learnflow-sepia.vercel.app
**Architecture:** Next.js app with server-side rendering, 48+ tool pages, courses, pricing

## Overall SEO Grade: B-

LearnFlow is in significantly better shape than MentionPulse. It's built on Next.js with proper metadata configuration, has a sitemap, robots.txt, FAQ schema markup, individual tool pages with JSON-LD, and a solid internal linking structure. The main issues are inconsistencies, missing schema types, and some technical gaps.

---

### What's Good (Keep These)

1. **Next.js metadata API** — Proper `<title>`, `<meta description>`, Open Graph, and Twitter Card tags configured in `layout.tsx`. Title template system (`%s | LearnFlow`) for consistent page titles.
2. **Sitemap.xml** — Dynamically generated from tool data, includes all tool pages, main pages, with proper `lastModified`, `changeFrequency`, and `priority` values.
3. **robots.txt** — Properly configured, allows all crawling except `/api/`, references sitemap.
4. **FAQ Schema (JSON-LD)** — FAQPage schema on the homepage with 5 questions. Properly implemented with `dangerouslySetInnerHTML`.
5. **SoftwareApplication Schema** — Each tool detail page has JSON-LD SoftwareApplication schema with name, description, category, pricing, and offers.
6. **48+ Individual Tool Pages** — Each tool has its own URL (`/tools/[slug]`), unique title, description, OG tags, and schema. This is a massive SEO asset.
7. **Breadcrumb navigation** — Tool pages have visual breadcrumbs (Home > Tools > [Tool Name]).
8. **Static generation** — `generateStaticParams()` pre-renders all tool pages at build time for fast loading and guaranteed crawlability.
9. **Internal linking** — Homepage links to featured tools, tools page, categories filter to tool pages, tool pages link to related tools in the same category.
10. **Semantic heading hierarchy** — Proper h1 > h2 > h3 structure across pages.
11. **Mobile-first design** — Responsive grid layouts, mobile menu, proper touch targets.
12. **`lang="en"` attribute** — Present on `<html>` tag.
13. **Footer with structured links** — 4-column footer with links to all major sections.
14. **Keyword-rich content** — Homepage uses terms like "AI tools," "AI tool directory," "prompt engineering course," "curated" naturally.

---

### Critical Issues (Fix Before Launch)

#### C1. OG Description Inconsistency
**Impact: MEDIUM-HIGH**
The `layout.tsx` metadata has two different descriptions:
- `description`: "Browse 48+ curated AI tools with real reviews..." (good, specific)
- `openGraph.description`: "Discover 100+ AI tools and learn how to use them." (outdated — says 100+ but only 48+ exist)

**Fix:** Align OG description with the main description. Use the same copy or a shortened version.

#### C2. No Canonical URL Configuration
**Impact: MEDIUM-HIGH**
No `metadataBase` or canonical URL set in the Next.js metadata. The staging URL (`learnflow-sepia.vercel.app`) could get indexed instead of the production domain.

**Fix:** Add to `layout.tsx`:
```tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://learnflow.io'),
  alternates: {
    canonical: '/',
  },
  // ... rest of metadata
}
```

#### C3. Dead Footer Links
**Impact: MEDIUM**
Multiple footer links point to `#` with no destination:
- Blog
- Newsletter
- Help Center
- Contact Us
- FAQ
- Privacy Policy
- Terms of Service
- Cookie Policy

These are trust signals for E-E-A-T and are expected by both users and search engines. Dead links signal an incomplete/unfinished site.

**Fix:** Create actual pages for at minimum: Privacy Policy, Terms of Service, and Contact. The others can be added over time.

#### C4. Tools Page is Client-Side Rendered
**Impact: MEDIUM-HIGH**
The `/tools` page is marked `'use client'` and renders the tool list entirely with client-side JavaScript. This means:
- Googlebot *may* render it, but delayed JS-rendered content is lower priority
- The tool grid, search, and filtering won't appear in the initial HTML
- Other search engines (Bing, DuckDuckGo) and AI crawlers may miss it entirely

**Fix:** Refactor `/tools/page.tsx` to be a server component that renders the full tool list in the initial HTML, with client-side enhancement for search/filter functionality. Use a pattern like:
- Server component renders all tools in static HTML
- Client component handles search/filter interactively
- URL params (`?category=Writing`) for filter state (already partially in place)

#### C5. Missing BreadcrumbList Schema
**Impact: MEDIUM**
Tool pages have visual breadcrumbs but no BreadcrumbList JSON-LD schema. Adding structured data for breadcrumbs enables breadcrumb rich results in Google.

**Fix:** Add to each tool page:
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://learnflow.io" },
    { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://learnflow.io/tools" },
    { "@type": "ListItem", "position": 3, "name": "ChatGPT" }
  ]
}
```

---

### Quick Wins (Easy Improvements, Big Impact)

#### Q1. Add Keywords to Tool Page Titles
Current: `ChatGPT -- AI Tool | LearnFlow`
Better: `ChatGPT Review & Guide 2026 | LearnFlow AI Tools`

Adding "Review" or "Guide" + year signals freshness and matches informational intent queries like "ChatGPT review 2026."

**Estimated effort:** 10 minutes (change the template in `[slug]/page.tsx`)
**Estimated impact:** MEDIUM — better keyword targeting for tool pages

#### Q2. Add Blog / Learning Content Hub
The site has courses but no free blog content to capture top-of-funnel search traffic. Posts like "Best AI writing tools 2026," "ChatGPT vs Claude comparison," "How to use AI for [workflow]" would drive significant organic traffic.

**Estimated effort:** 2-4 hours (setup), ongoing content creation
**Estimated impact:** VERY HIGH — content is the #1 organic growth lever

#### Q3. Add Organization Schema to Layout
A global Organization JSON-LD schema in the root layout gives Google clear signals about the brand.

**Estimated effort:** 5 minutes
**Estimated impact:** MEDIUM — brand knowledge panel potential

#### Q4. Add ItemList Schema to Tools Directory Page
The `/tools` page is a list of software. Adding ItemList schema helps Google understand the page structure.

**Estimated effort:** 15 minutes
**Estimated impact:** MEDIUM — potential for list-style rich results

#### Q5. Improve OG Image
Current OG image references `/og-image.png`. Verify this file actually exists and is properly designed (1200x630, brand colors, clear text).

**Estimated effort:** 30 minutes (design + deploy)
**Estimated impact:** HIGH — social sharing appearance directly affects click-through

#### Q6. Add Keyword-Rich Heading to Tools Page
The `/tools` page H1 is "AI Tools Directory" — good but could be stronger. Consider: "AI Tools Directory — Compare 48+ AI Tools for Every Workflow"

**Estimated effort:** 2 minutes
**Estimated impact:** LOW-MEDIUM

#### Q7. Course Pages Need SEO Metadata
Check that `/courses` and individual course pages have proper title tags, descriptions, and schema (Course schema from schema.org).

**Estimated effort:** 30 minutes
**Estimated impact:** MEDIUM — courses are a premium differentiator

---

### Target Keywords

| Keyword | Intent | Est. Monthly Volume | Difficulty | Priority |
|---------|--------|-------------------|------------|----------|
| best ai tools | Informational/Commercial | 40,000-60,000 | High (75) | P1 |
| ai tools directory | Navigational/Commercial | 2,000-4,000 | Medium (45) | P1 |
| best ai tools 2026 | Informational | 15,000-30,000 | High (65) | P1 |
| ai writing tools | Commercial | 12,000-20,000 | High (60) | P1 |
| ai coding tools | Commercial | 5,000-10,000 | Medium (50) | P2 |
| chatgpt alternatives | Commercial | 20,000-40,000 | High (70) | P2 |
| prompt engineering course | Commercial | 3,000-6,000 | Medium (50) | P2 |
| free ai tools | Informational/Commercial | 25,000-50,000 | High (70) | P2 |
| ai tool comparison | Commercial | 1,500-3,000 | Medium (40) | P3 |
| learn ai tools | Informational | 1,000-2,000 | Low (30) | P3 |

**Primary keyword cluster:** "AI tools" + "AI tools directory" + "best AI tools"
**Secondary cluster:** "[category] AI tools" (writing, coding, design, image, video, audio)
**Long-tail opportunity:** "[tool name] review," "[tool A] vs [tool B]," "best AI tools for [use case]"

---

### LearnFlow Schema Markup Recommendations

#### 1. Organization Schema (PRIORITY 1) — Add to `layout.tsx`
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "LearnFlow",
  "url": "https://learnflow.io",
  "logo": "https://learnflow.io/favicon.svg",
  "description": "AI tool discovery platform with curated directory and structured courses.",
  "sameAs": []
}
```

#### 2. WebSite Schema with SearchAction (PRIORITY 1) — Add to `layout.tsx`
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "LearnFlow",
  "url": "https://learnflow.io",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://learnflow.io/tools?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```
This enables the sitelinks search box in Google.

#### 3. BreadcrumbList Schema (PRIORITY 1) — Add to tool pages
Already described above in C5.

#### 4. Course Schema (PRIORITY 2) — Add to course pages
```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Prompt Engineering Mastery",
  "description": "Learn advanced prompt engineering techniques...",
  "provider": {
    "@type": "Organization",
    "name": "LearnFlow"
  },
  "offers": {
    "@type": "Offer",
    "price": "19",
    "priceCurrency": "USD",
    "availability": "https://schema.org/OnlineOnly"
  }
}
```

#### 5. ItemList Schema (PRIORITY 2) — Add to `/tools` page
```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "AI Tools Directory",
  "numberOfItems": 48,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "url": "https://learnflow.io/tools/chatgpt"
    }
    // ... all tools
  ]
}
```

#### Already Implemented (Confirmed Good):
- FAQPage schema on homepage
- SoftwareApplication schema on tool detail pages

---

### Content Gap Analysis vs Competitors

| Content Type | LearnFlow | G2 | Capterra | There's An AI For That | Futurepedia |
|-------------|-----------|-----|----------|----------------------|-------------|
| Tool directory | Yes (48+) | Yes (1000+) | Yes (1000+) | Yes (5000+) | Yes (3000+) |
| Individual tool pages | Yes | Yes | Yes | Yes | Yes |
| Tool comparison pages | NO | Yes | Yes | No | No |
| Blog / articles | NO | Yes (extensive) | Yes (extensive) | No | Yes |
| User reviews | NO | Yes (core feature) | Yes (core feature) | No | No |
| Courses | Yes (4) | No | No | No | No |
| AI matching quiz | Yes | No | No | No | No |
| Newsletter | Yes | Yes | Yes | Yes | Yes |
| API | No | Yes | Yes | No | No |
| Pricing comparison | Partial (per tool) | Yes | Yes | No | No |
| Category landing pages | Partial (filter) | Yes | Yes | Yes | Yes |

**Key Differentiators to Lean Into:**
- The AI matching quiz is unique — promote it in SEO content
- Courses are a differentiator vs pure directories — create SEO content around "learn [tool]"
- Smaller, curated focus (48 vs 5000+) can be positioned as "quality over quantity"

**Top Content Gaps to Fill (Priority Order):**
1. **Comparison pages** — "[Tool A] vs [Tool B]" pages (e.g., "ChatGPT vs Claude," "Midjourney vs DALL-E 3"). High purchase intent, moderate competition.
2. **Blog** — "Best AI tools for [use case]" posts, tool roundups, prompt engineering guides
3. **Category landing pages** — Dedicated static pages for each category (`/ai-writing-tools`, `/ai-coding-tools`) instead of just URL params
4. **User reviews / ratings** — Even simple star ratings + review count would add AggregateRating schema potential
5. **Tool pricing comparison pages** — "Free AI tools 2026," "Cheapest AI writing tools"

---
---

# Cross-Product Recommendations

### 1. Domain Setup (BLOCKING)
Both sites are on Vercel staging URLs. Before any SEO work matters, custom domains must be active:
- `mentionpulse.io` (or similar)
- `learnflow.io` (or similar)

Vercel staging URLs will accumulate zero lasting SEO value. Every day without custom domains is wasted indexing potential.

### 2. Google Search Console Setup
Register both domains in Google Search Console immediately upon domain activation. Submit sitemaps, monitor indexing.

### 3. Bing Webmaster Tools
Register both domains. Bing powers DuckDuckGo and ChatGPT's web search. Non-trivial traffic source.

### 4. AI Search Optimization
Both products should be optimized for AI search engines (ChatGPT, Perplexity, Google AI Overviews):
- Clear, factual content that AI can cite
- FAQ sections with concise answers (both have this -- good)
- Structured data that AI crawlers can parse
- Brand mentions in third-party content (Reddit posts, blog mentions, directory listings)

### 5. Page Speed Baseline
Run Lighthouse audits on both sites once domains are live. Key metrics:
- Largest Contentful Paint (LCP) < 2.5s
- First Input Delay (FID) < 100ms
- Cumulative Layout Shift (CLS) < 0.1

MentionPulse landing page is likely fast (static HTML, inline CSS). LearnFlow needs verification (Next.js can be heavy if not optimized).

### 6. Indexing Prevention for Staging
Add `noindex` to both staging URLs NOW to prevent Google from indexing them:
- MentionPulse: add `<meta name="robots" content="noindex, nofollow">` to the staging `index.html`
- LearnFlow: Vercel should handle this with preview deployment headers, but verify

---

## Summary Table

| Factor | MentionPulse | LearnFlow |
|--------|-------------|-----------|
| **Grade** | D+ | B- |
| Title tag | Weak (missing keywords) | Good (template system) |
| Meta description | MISSING | Good |
| Open Graph | MISSING | Good (minor inconsistency) |
| Twitter Cards | MISSING | Good |
| Canonical | MISSING | MISSING |
| Schema markup | MISSING | Partial (FAQ + SoftwareApp) |
| Sitemap | MISSING | Good (dynamic) |
| robots.txt | MISSING | Good |
| Heading hierarchy | Good | Good |
| Internal linking | Minimal (single page) | Good |
| Mobile responsive | Good | Good |
| Content depth | Single page only | 48+ tool pages + courses |
| Blog / content hub | MISSING | MISSING |
| Page speed (est.) | Fast | Needs verification |

---

## Priority Action Items (Both Sites)

### Immediate (This Week)
1. [ ] [Forge] MentionPulse: Add meta description, OG tags, Twitter cards, canonical URL
2. [ ] [Forge] MentionPulse: Add FAQPage + SoftwareApplication JSON-LD schema
3. [ ] [Forge] MentionPulse: Fix title tag for better keyword targeting
4. [ ] [Forge] LearnFlow: Add canonical URL / metadataBase configuration
5. [ ] [Forge] LearnFlow: Fix OG description inconsistency
6. [ ] [Forge] LearnFlow: Add Organization + WebSite schema to layout
7. [ ] [Forge] LearnFlow: Add BreadcrumbList schema to tool pages

### Before Launch
8. [ ] [Forge] Both: Custom domains active and configured
9. [ ] [Forge] Both: Google Search Console + Bing Webmaster Tools setup
10. [ ] [Forge] MentionPulse: Create robots.txt + sitemap.xml
11. [ ] [Forge] MentionPulse: Create proper favicon set
12. [ ] [Forge] LearnFlow: Fix /tools page SSR (client-side rendering issue)
13. [ ] [Forge] LearnFlow: Fix dead footer links (Privacy, Terms at minimum)
14. [ ] [Forge] Both: Create OG images (1200x630)

### Post-Launch (First Month)
15. [ ] [Forge] Both: Start blog / content hub
16. [ ] [Forge] LearnFlow: Build comparison pages ([Tool A] vs [Tool B])
17. [ ] [Forge] LearnFlow: Create dedicated category landing pages
18. [ ] [Forge] MentionPulse: Create competitor comparison pages
19. [ ] [Forge] LearnFlow: Add Course schema to course pages
20. [ ] [SEO] Both: Keyword tracking setup and baseline rankings

---

SEO_DONE: initial audit for MentionPulse + LearnFlow — pipeline-runs/2026-03-19/seo-audit-both.md
