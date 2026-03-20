# AskDash -- Combined SEO + CRO Audit

**Date:** 2026-03-19
**Auditor:** Shaydee Marketing (SEO Specialist + Growth Hacker)
**Target:** AskDash (askdash.io)
**Stack:** React 19 SPA (Vite) + Express API + Clerk Auth + Stripe Billing
**Status:** Feature-complete, awaiting domain + deployment

---

## PART 1: SEO AUDIT

### Overall SEO Grade: C+

AskDash has better-than-average meta tag and schema markup implementation for an SPA, but the fundamental rendering architecture (client-side React) severely limits organic search potential. The blog content strategy is a strong start but too thin to drive meaningful traffic yet.

---

### 1. Meta Tags

**Title Tag:** "AskDash -- Instant Answers From Your Business Data"
- Good length (52 chars), includes brand + value prop
- Could be stronger with a target keyword lead: "AI Business Analytics -- Ask Questions, Get Answers | AskDash"

**Meta Description:** "Connect Stripe, Google Sheets, or QuickBooks and ask business questions in plain English. Get instant answers with charts. Free to start."
- Good length (139 chars), includes integrations, benefit, and CTA
- Missing power keywords: "AI", "no-code", "dashboard"

**Open Graph Tags:**
- og:title -- present, matches title
- og:description -- present, slightly different (good)
- og:type -- "website" (correct)
- og:url -- "https://askdash.io" (correct)
- og:image -- MISSING. This is critical. Social shares will have no preview image.

**Twitter Cards:**
- twitter:card -- "summary_large_image" (correct intent)
- twitter:title -- present
- twitter:description -- present
- twitter:image -- MISSING. The card type demands an image; without it, Twitter falls back to a generic card.
- twitter:site / twitter:creator -- MISSING

**Verdict:** Meta tags are 70% complete. The missing og:image and twitter:image are high-priority fixes -- social sharing without preview images kills click-through rates by 40-60%.

---

### 2. Heading Structure

**Home page (Home.jsx):**
- H1: "Instant Answers From Your Business Data" -- good, single H1
- H2s: "Your data shouldn't require a data team", "Ask. Get answers. That's it.", "See it in action", "Your data is safe with us", "Simple, transparent pricing", "Questions? Answers." -- well-structured section hierarchy
- H3s used for sub-items within sections (benefits, features, FAQ)
- Heading hierarchy is clean and semantic

**Blog pages:**
- H1 present on each post (title)
- Blog index uses H1 "Blog" and H2 for post titles in the listing

**Other pages (Pricing, Privacy, Terms):**
- Use H2 as top heading (not H1) -- minor issue since they're nested in the Layout outlet

**Verdict:** Heading structure is solid. The home page follows proper H1 > H2 > H3 hierarchy.

---

### 3. Client-Side Rendering -- THE BIG PROBLEM

**Architecture:** Pure client-side React SPA (Vite build, `createRoot`, BrowserRouter)

**What Googlebot sees on first load:**
```html
<div id="root"></div>
<script type="module" src="/assets/index-ByCo0c0Y.js"></script>
```

That is it. All content -- the landing page, blog posts, pricing, FAQ -- is rendered by JavaScript after the bundle loads. While Googlebot can execute JavaScript, there are significant problems:

1. **Crawl budget waste:** Google must render every page, which is expensive. For a new domain with low authority, Google may not bother rendering all pages.
2. **Indexing delays:** JS-rendered content takes days to weeks longer to index vs. server-rendered HTML.
3. **Blog content invisible at crawl time:** The 3 blog posts contain valuable SEO content, but they exist only as JSX components. Google may never index them properly.
4. **Dynamic meta tags not picked up:** Blog pages set `document.title` and meta descriptions via `useEffect` -- these run client-side and are NOT in the initial HTML. Google and social crawlers will see the default index.html meta tags for every page, not the page-specific ones.
5. **No pre-rendered HTML for any page.** Every route returns the same empty shell.

**Impact:** This single issue drops the SEO grade by a full letter. Without SSR/SSG, AskDash will struggle to rank for any competitive keywords.

**Fix options (in order of effort):**
- **Quick win:** Use `react-snap` or `prerender-spa-plugin` to generate static HTML for public pages at build time
- **Medium effort:** Migrate to Next.js (App Router) or Remix for SSR/SSG on marketing pages
- **Alternative:** Use a separate static site (Astro, Hugo) for the landing page and blog, keep the React SPA for the authenticated app

---

### 4. Schema Markup

**Current implementation (in index.html):**
```json
{
  "@type": "SoftwareApplication",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": [Free, Starter ($19), Pro ($49), Business ($99)]
}
```

This is well-done. The pricing offers are structured correctly and will show in rich results.

**Missing schema opportunities:**
- **FAQPage schema** -- the home page has 6 FAQ items. Adding FAQ schema would likely trigger FAQ rich results in Google, significantly increasing SERP real estate
- **Article schema** on blog posts (with author, datePublished, dateModified)
- **Organization schema** (logo, social profiles, contact info)
- **BreadcrumbList schema** for blog post navigation
- **HowTo schema** on the "How to Analyze Stripe Data" blog post (perfect fit)

**Verdict:** Good foundation with SoftwareApplication. Adding FAQPage schema is the highest-impact quick win.

---

### 5. Sitemap / robots.txt

- **robots.txt:** MISSING -- not found anywhere in the project
- **sitemap.xml:** MISSING -- not found anywhere in the project

Both are essential for a new domain. Without a sitemap, Google has no roadmap of your pages. Without robots.txt, there is no crawl directive (and Google may flag warnings in Search Console).

**Required files (add to `client/public/`):**

**robots.txt:**
```
User-agent: *
Allow: /
Disallow: /chat
Disallow: /settings
Disallow: /dashboards
Disallow: /insights
Disallow: /sign-in
Disallow: /sign-up
Sitemap: https://askdash.io/sitemap.xml
```

**sitemap.xml:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.w3.org/2000/urlset/0.9">
  <url><loc>https://askdash.io/</loc><priority>1.0</priority></url>
  <url><loc>https://askdash.io/pricing</loc><priority>0.8</priority></url>
  <url><loc>https://askdash.io/blog</loc><priority>0.8</priority></url>
  <url><loc>https://askdash.io/blog/analyze-stripe-data</loc><priority>0.7</priority></url>
  <url><loc>https://askdash.io/blog/small-business-analytics</loc><priority>0.7</priority></url>
  <url><loc>https://askdash.io/blog/quickbooks-reports</loc><priority>0.7</priority></url>
  <url><loc>https://askdash.io/privacy</loc><priority>0.3</priority></url>
  <url><loc>https://askdash.io/terms</loc><priority>0.3</priority></url>
</urlset>
```

---

### 6. Target Keywords (Recommended 10)

Based on the product's value prop, integrations, and existing blog content:

| Keyword | Search Intent | Difficulty | Priority |
|---------|--------------|------------|----------|
| ai business analytics | Commercial | Medium | 1 |
| ask questions about business data | Informational | Low | 2 |
| stripe analytics dashboard | Commercial | Medium | 3 |
| analyze stripe data without code | Informational | Low | 4 |
| small business analytics tool | Commercial | Medium | 5 |
| google sheets analytics ai | Commercial | Low | 6 |
| quickbooks reports ai | Commercial | Low | 7 |
| natural language data analytics | Informational | Medium | 8 |
| business intelligence for small business | Commercial | High | 9 |
| alternative to looker for small business | Commercial | Medium | 10 |

The blog already targets #4, #5, and #7 loosely. The home page copy naturally covers #1 and #2. Keywords #3, #6, and #10 represent the strongest content gaps.

---

### 7. Content Indexability Summary

| Page | Indexable? | Issue |
|------|-----------|-------|
| / (Home) | Partial | Content only visible after JS execution |
| /pricing | Partial | Same; plus meta tags are shared with index.html |
| /blog | Partial | Blog listing rendered client-side only |
| /blog/* (3 posts) | Partial | Full articles exist only in JSX, not in HTML source |
| /privacy | Partial | Static legal content trapped in JS |
| /terms | Partial | Same |
| /chat, /dashboards, etc. | N/A | Authenticated; should be blocked by robots.txt |
| /shared/:id | Partial | Shareable query pages -- good for backlinks but JS-rendered |

**Bottom line:** Every public page has an indexability problem due to client-side rendering. The blog posts are the most painful loss -- they contain high-quality, keyword-targeted content that Google may never properly index.

---

### 8. Additional SEO Recommendations

1. **Add canonical tags** -- each page should have `<link rel="canonical" href="..." />` to prevent duplicate content issues (especially with query parameters from Stripe/OAuth callbacks)
2. **Add `lang` attribute** -- already present (`<html lang="en">`) -- good
3. **Image alt text** -- the site uses SVG icons inline (no alt text issues), but the favicon.svg should have a fallback PNG for Apple devices (`<link rel="apple-touch-icon">`)
4. **Internal linking** -- blog posts should link to each other and to the product pages; currently they appear siloed
5. **Page speed** -- Vite + React 19 with Tailwind CSS v4 is a lean stack; bundle size should be small. Verify with Lighthouse after deployment.
6. **Structured data for blog** -- each blog post page should inject its own JSON-LD Article schema (currently only SoftwareApplication exists globally)

---

## PART 2: CRO AUDIT

### Overall CRO Grade: B+

AskDash has a strong landing page with clear value prop, good visual hierarchy, smart use of interactive demos, and well-placed CTAs. The authenticated app flow (Clerk) is modern and low-friction. The main gaps are around onboarding clarity post-signup and feature discoverability.

---

### 1. Onboarding Flow (Clerk Auth)

**Sign-up path:** Home > "Start Free" or "Get Started" > /sign-up (Clerk component)

**Strengths:**
- Clerk appearance is custom-themed to match the dark UI (not a jarring white Clerk modal)
- Social login available (Google, GitHub, etc.) -- reduces friction
- After sign-up, user is redirected to `/chat` immediately
- No email verification gate before first use (Clerk handles this in background)

**Weaknesses:**
- After landing on `/chat` for the first time, users have zero connected data sources. The Chat page loads with no onboarding prompt or wizard -- users must discover `/settings/sources` on their own via the nav.
- There is no "connect your first data source" guided flow or empty-state nudge on the Chat page.
- The nav shows "Sources" with a lightning bolt icon, which is not immediately intuitive for "connect your data."

**Recommendation:** Add a first-time user detection (check if `sources.length === 0` on Chat mount) and show a prominent "Connect Your First Data Source" card with a one-click path to `/settings/sources`. This is the single biggest CRO fix for activation rate.

---

### 2. Value Prop Clarity

**Grade: A-**

The hero section communicates the value prop in under 3 seconds:
- Badge: "AI-powered business analytics"
- H1: "Instant Answers From Your Business Data"
- Subhead: "Connect your tools. Ask questions in plain English. Get charts and insights -- no SQL, no analyst, no waiting."
- CTA: "Start Free" (primary) + "See How It Works" (secondary)
- Trust: "No credit card required. Free forever."

**What works:**
- The typed demo on the right side of the hero shows the product in action before the user scrolls -- this is excellent
- Demo cycles through 4 realistic queries with animated charts
- Pain points section ("Hours in spreadsheets", "Waiting for analyst reports", "Dashboard tools you never learn") resonates with target audience

**What could improve:**
- The "Join 500+ businesses" social proof number feels arbitrary and may hurt credibility if it cannot be backed up. Consider "Join hundreds of businesses" or removing it until real numbers exist.
- Testimonials appear fabricated (Sarah K., Mike R., Priya D.) -- fake testimonials can damage trust. Either use real ones or remove entirely. An alternative: show logos, aggregate stats, or a "beta users" badge.

---

### 3. First-Time User Experience

**Flow:** Sign up > /chat (empty) > ??? > /settings/sources > Connect OAuth > Back to /chat > Ask first question

**Issues:**
- The gap between sign-up and first value moment is too wide. User must:
  1. Realize they need to connect a source
  2. Find the "Sources" nav item
  3. Click through OAuth
  4. Return to Chat
  5. Type their first question
- No sample/demo data available for users who want to explore before connecting real data
- No suggested questions or templates shown on first visit

**Recommendation:** Reduce time-to-first-value by either (a) pre-loading a demo dataset so users can ask questions immediately, or (b) showing a guided 3-step onboarding overlay after first sign-in.

---

### 4. Dashboard Usability

**Grade: B**

- Clean navigation with 6 items: Chat, Sources, Insights, Dashboards, Pricing, Settings
- Mobile responsive with hamburger menu
- Dark theme is consistent and professional
- User avatar + email shown in nav (good for context)

**Issues:**
- 6 nav items for a product this early may cause decision paralysis. "Insights" vs "Dashboards" vs "Chat" -- unclear how they differ to a new user
- No breadcrumbs or page titles visible in the nav to orient the user
- The "Pricing" link in the main app nav (for logged-in users) feels like a sales nag rather than a utility -- consider moving it to Settings or a more subtle location

---

### 5. CTA Placement and Clarity

**Grade: A**

The CTA strategy is well-executed:

| Location | CTA Text | Type | Notes |
|----------|----------|------|-------|
| Hero (signed out) | "Start Free" | Primary glow button | Strong, clear, above fold |
| Hero (signed out) | "See How It Works" | Ghost button | Good secondary action |
| Nav (signed out) | "Sign In" / "Get Started" | Ghost / Glow | Persistent on scroll |
| Pricing section | "Upgrade to [Plan]" / "Start Free" | Per-card buttons | Clear tier differentiation |
| Bottom CTA section | "Start Free -- 50 queries/month" | Primary glow | Strong closer |
| Mobile sticky bar | "Start Free" (scrolls in after 600px) | Full-width glow | Excellent mobile conversion tool |
| Nav (signed in) | "Ask a question" link to /chat | N/A | Could be more prominent |

**Strengths:**
- Mobile sticky CTA bar appears after scrolling 600px -- smart mobile optimization
- "No credit card required" shown under primary CTA -- reduces friction
- Pricing cards show "Current Plan" / "Most Popular" badges -- good anchoring

**Improvement:** The final CTA before the footer could include a testimonial or trust signal adjacent to it for maximum effect.

---

### 6. Feature Discoverability

**Grade: B-**

Features presented on the landing page:
- Natural language queries (with mock chat demo)
- Auto-generated charts (with mock chart demo)
- Pin to dashboard (with mock dashboard demo)
- Integrations bar (Stripe, Google Sheets, QuickBooks, Shopify, HubSpot)

**Issues in the app:**
- "Insights" page (AI-generated proactive insights) is a major differentiator but is not prominently featured on the landing page
- "Deep Analysis" (Claude-powered reports, Pro feature) is mentioned in pricing but has no demo or explanation
- "Weekly Digest" (Business feature) has no explanation or preview
- "Query Sharing" (/shared/:id) is not mentioned on the landing page at all
- CSV upload as a data source is not called out (appeals to users who do not use Stripe/Sheets)

**Recommendation:** Add a "Power features" section to the landing page showcasing Insights, Deep Analysis, and Sharing. These are differentiators vs. competitors.

---

### 7. Pricing Page CRO

**Grade: B+**

- 4 tiers clearly presented (Free, Starter $19, Pro $49, Business $99)
- "Most Popular" badge on Pro -- good anchoring
- Annual toggle with "Save 20%" -- smart nudge
- Feature comparison with checkmarks
- Current plan indicator for logged-in users

**Issues:**
- No feature comparison table (just bullet lists per card) -- users cannot easily compare across tiers
- No FAQ below pricing addressing common objections ("Can I downgrade?", "What happens to my data?")
- The free tier could show a subtle "Limited" label on features to create urgency
- No annual pricing on the dedicated /pricing page (only on the home page section)

---

### 8. Top 5 Quick Wins (Highest Impact, Lowest Effort)

| # | Fix | Impact | Effort | Details |
|---|-----|--------|--------|---------|
| 1 | Add og:image and twitter:image | High | 30 min | Create a 1200x630 branded card image. Without it, every social share looks broken. |
| 2 | Add robots.txt + sitemap.xml | High | 15 min | Two static files in `client/public/`. Required for Google Search Console. |
| 3 | Add first-time user onboarding on /chat | High | 2 hrs | Check `sources.length === 0`, show "Connect your first source" card with button to /settings/sources |
| 4 | Add FAQPage schema markup | Medium | 30 min | The FAQ data already exists in Home.jsx. Inject JSON-LD in the page head. Will likely trigger rich results. |
| 5 | Pre-render public pages | High | 4 hrs | Use `react-snap` to generate static HTML for /, /pricing, /blog/*, /privacy, /terms at build time. Fixes the core indexability problem. |

---

## PRIORITY ACTION ITEMS

### Must-do before launch (blocks SEO effectiveness):
1. Add robots.txt and sitemap.xml to `client/public/`
2. Add og:image and twitter:image meta tags (create the image asset)
3. Pre-render or SSG the public-facing pages (Home, Pricing, Blog, Privacy, Terms)
4. Add canonical tags to every page

### Should-do within first week:
5. Add FAQPage structured data to the home page
6. Add Article structured data to each blog post
7. Build the first-time user onboarding flow on /chat
8. Remove or replace fake testimonials with real social proof
9. Add internal links between blog posts and to product pages

### Nice-to-have (ongoing):
10. Publish 2-3 more blog posts targeting remaining keyword gaps (#3, #6, #10)
11. Add a feature comparison table to the pricing page
12. Create a "Power Features" section on the landing page for Insights, Deep Analysis, and Sharing
13. Consider a separate static site (Astro) for marketing pages long-term

---

## Summary

**SEO Grade: C+** -- Good meta tags and schema for a React SPA, but the client-side rendering architecture is a fundamental SEO barrier. No robots.txt, no sitemap, missing social images. The blog content strategy is smart but undermined by the SPA rendering. Fix the rendering problem and this jumps to a B+.

**CRO Grade: B+** -- Strong landing page with clear value prop, interactive demo, well-placed CTAs, and mobile sticky bar. Clerk auth is low-friction. The main conversion gap is post-signup onboarding: users land on an empty Chat page with no guidance toward connecting their first data source. Fix the onboarding flow and this becomes an A-.

**Single most impactful change:** Pre-render public pages (SSG) or migrate marketing pages to a static framework. This one change fixes the SEO rendering problem, improves page speed, and ensures social crawlers see the correct meta tags per page.
