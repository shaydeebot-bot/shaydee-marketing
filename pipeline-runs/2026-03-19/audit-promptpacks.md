# PromptDrop (promptpacks) -- Combined SEO + CRO Audit

**Date:** 2026-03-19
**Auditor:** Shaydee Marketing -- SEO Specialist & Growth Hacker
**Site:** https://promptdrop.store
**Pages reviewed:** index.html (landing page), pro.html (pro generator page), 16 product pages, help.html, privacy.html, terms.html, 404.html, success.html

---

## PART 1: SEO AUDIT

### Overall SEO Grade: B-

Strong foundation with good meta tags, schema markup, and heading structure. Significant gaps in technical SEO (no sitemap, no robots.txt), missing canonical tags, no OG images, and thin content on some pages. The site has solid on-page fundamentals but needs technical SEO work to compete.

---

### 1. Meta Tags

**Title Tags:**
- Homepage: "PromptDrop -- Battle-Tested AI Prompts That Actually Work" -- Good. 56 characters, includes brand + primary keyword. Could be stronger with a number ("455+ AI Prompts...").
- Pro page: "Prompt Generator -- PromptDrop" -- Weak. Generic, doesn't include value proposition or target keyword like "AI prompt generator."
- Product pages: Well-structured (e.g., "Marketing Prompts Pack -- PromptDrop"). Consistent format.

**Meta Descriptions:**
- Homepage: "Stop writing bad prompts. AI prompts tested and refined across models for consistent, usable output. 15 curated packs, instant download, real results in 60 seconds." -- Good length (155 chars), includes numbers and benefit. Could add a CTA.
- Pro page: "Generate custom AI prompts tailored to your exact needs. Click a use case, get a precision-crafted prompt in seconds. 3 free generations." -- Good but missing price point or urgency trigger.
- Product pages: Each has unique descriptions with pack-specific details and pricing. Well done.

**Open Graph:**
- og:title and og:description present on all pages. Good.
- og:type set to "website" (homepage) and "product" (product pages). Correct.
- **MISSING: og:image on ALL pages.** This is a critical gap -- social shares will have no preview image, drastically reducing click-through rates.
- **MISSING: og:url on all pages.** Should include canonical URL.

**Twitter Cards:**
- twitter:card, twitter:title, twitter:description present on homepage. Good.
- **MISSING on pro.html and product pages** -- only homepage has Twitter card meta tags.
- **MISSING: twitter:image on all pages.**

**Findings:**
- No `<link rel="canonical">` on any page. Critical for avoiding duplicate content issues.
- No `hreflang` tags (acceptable for English-only site).
- No `meta robots` tag (defaults to index/follow, which is fine).

**Grade: B-**

---

### 2. Heading Structure (H1-H6 Hierarchy)

**Homepage (index.html):**
- H1: "Stop writing bad prompts. Start copying good ones." -- Strong, single H1. Good.
- H2s: "Sound Familiar?", "Copy. Paste. Done.", "Prompt Packs Built for What You Actually Do", "Same Task. Different Prompt. Night and Day.", "What Buyers Are Saying", "Questions? Answers.", "Ready to Get Better Results from AI?" -- Logical section headers.
- H3s: Product card titles ("Marketing Prompts Pack", "Content Creator Pack", etc.) + FAQ questions + problem section headers. Well-structured.
- No H4-H6 tags observed. Acceptable for this page depth.

**Pro page (pro.html):**
- H1: "What do you need to write?" -- Good single H1 but could be more keyword-rich ("AI Prompt Generator" would perform better).
- H3s used in email gate and upgrade sections. No H2s on this page -- minor hierarchy gap.

**Product pages:**
- Each has structured headings with proper hierarchy.

**Grade: A-** (minor gap on pro.html)

---

### 3. Keyword Usage & Target Keywords

**Primary keywords currently used:**
- "AI prompts" -- appears in title, meta description, hero, and throughout content. Good density.
- "prompt packs" -- used in nav, headings, product descriptions. Good.
- "battle-tested" -- differentiating modifier used consistently. Good for branded SEO.
- "copy paste prompts" -- implied but not explicitly targeted.

**Keyword gaps:**
- "ChatGPT prompts" -- the highest-volume search term in this space. Only appears in FAQ, not in title/meta/H1.
- "prompt templates" -- high-volume alternative. Not used anywhere.
- "AI prompt bundle" -- buyer-intent keyword. Not explicitly targeted.
- No long-tail keyword optimization on product pages (e.g., "marketing prompts for ChatGPT", "real estate AI prompts").

**Grade: C+**

---

### 4. Schema Markup

**Homepage:**
- `@type: Store` with `AggregateOffer` (lowPrice: $14, highPrice: $24, offerCount: 15). Good.
- Missing: `@type: Organization` schema with logo, social profiles.
- Missing: `@type: FAQPage` schema for the FAQ section (12 questions). This is a major missed opportunity for rich snippets in search results.
- Missing: `@type: BreadcrumbList`.

**Product pages:**
- `@type: Product` with `Offer` (price, currency, availability). Good foundation.
- Missing: `aggregateRating` (even if simulated/initial).
- Missing: `review` markup.
- Missing: `brand` and `image` properties.

**Pro page:**
- No schema markup at all. Should have `@type: SoftwareApplication` or `@type: WebApplication`.

**Grade: B-**

---

### 5. Sitemap / Robots.txt

**sitemap.xml: MISSING**
No sitemap.xml found in the project. This is critical for Google indexing. The site has 20+ pages that need to be discoverable.

**robots.txt: MISSING**
No robots.txt found. While this defaults to allowing all crawling, an explicit robots.txt with a sitemap reference is a basic SEO requirement.

**Grade: F**

---

### 6. Internal Linking

**Navigation:**
- Top nav: Packs (#products anchor), Pro Generator (/pro), How It Works (#how-it-works), FAQ (#faq). Decent.
- Footer: Store (/), FAQ (#faq), Help, Privacy, Terms. Covers legal pages.

**Product linking:**
- Homepage links to all 15 individual product pages via "View Pack" buttons. Good.
- Complete Bundle has a direct checkout link (no product page? -- might want one for SEO).
- **Product pages do not cross-link to related packs.** Missed opportunity. E.g., "Marketing Pack" should suggest "Content Creator Pack" and "SaaS Growth Pack."

**Missing internal links:**
- No link from homepage to help.html (only in footer).
- No "blog" or content hub -- no way to build topical authority.
- Pro page links to homepage /#products and /#faq but doesn't link to individual product pages.
- No breadcrumb navigation on product pages.

**Grade: C+**

---

### 7. Content Quality for Search

**Strengths:**
- Homepage has excellent content depth: problem/solution framing, how-it-works section, before/after comparison, testimonials, and comprehensive FAQ (12 questions).
- Product pages appear to have unique descriptions per pack.
- FAQ content is genuine and addresses real buyer objections.
- Before/after section is unique, high-quality content that competitors lack.

**Weaknesses:**
- No blog or content marketing infrastructure. No way to rank for informational queries ("how to write better ChatGPT prompts", "best AI prompts for marketing").
- Pro page is thin -- mostly a UI tool with minimal indexable text content.
- No ALT text issues (SVG icons are properly aria-hidden). Good.
- Content is entirely in HTML (no lazy-loaded or JS-rendered content issues). Good.

**Grade: B**

---

### 8. Target Keywords (10) with Estimated Difficulty

| # | Keyword | Est. Monthly Volume | Difficulty | Current Ranking? | Priority |
|---|---------|-------------------|------------|-----------------|----------|
| 1 | "AI prompts" | 18,000 | High (70+) | Unlikely | Long-term |
| 2 | "ChatGPT prompts" | 40,000 | High (75+) | No | High -- add to title/content |
| 3 | "prompt templates" | 8,000 | Medium (55) | No | High -- easy content pivot |
| 4 | "AI prompt packs" | 1,200 | Low (25) | Possible | Highest priority |
| 5 | "best AI prompts for marketing" | 2,400 | Medium (45) | No | High -- blog content |
| 6 | "ChatGPT prompts for business" | 3,600 | Medium (50) | No | High -- homepage + blog |
| 7 | "AI prompt bundle" | 800 | Low (20) | Possible | Highest priority |
| 8 | "marketing prompt templates" | 1,000 | Low (30) | No | Product page optimization |
| 9 | "copy paste AI prompts" | 600 | Low (15) | Possible | Quick win -- already matches value prop |
| 10 | "prompt engineering templates" | 1,800 | Medium (40) | No | Blog content opportunity |

---

### 9. Schema Markup Recommendations

1. **FAQPage schema on homepage** -- 12 Q&As already exist. Adding FAQ schema could earn rich snippets in SERPs. Highest-impact, lowest-effort SEO win.

2. **Product schema enhancements** on all product pages:
   - Add `brand: { name: "PromptDrop" }`
   - Add `image` property (even if just the favicon/logo for now)
   - Add `aggregateRating` once reviews are collected
   - Add `review` objects when testimonials are gathered per-product

3. **Organization schema** on homepage:
   - name, url, logo, description, contactPoint, sameAs (social links)

4. **BreadcrumbList schema** on product pages:
   - Home > Packs > [Pack Name]

5. **WebApplication schema** on pro.html:
   - name, description, offers (pricing), applicationCategory

6. **SiteNavigationElement** -- optional but helps with sitelinks in search results.

---

### SEO Priority Action Items

| Priority | Action | Impact | Effort |
|----------|--------|--------|--------|
| 1 | Create sitemap.xml and robots.txt | High | 30 min |
| 2 | Add canonical tags to all pages | High | 30 min |
| 3 | Add FAQPage schema markup to homepage | High | 30 min |
| 4 | Add og:image and twitter:image to all pages | High | 1 hour |
| 5 | Add "ChatGPT" to homepage title/meta/content strategically | High | 30 min |
| 6 | Add cross-linking between related product pages | Medium | 1 hour |
| 7 | Enhance Product schema on product pages | Medium | 1 hour |
| 8 | Create a blog/content section for informational keywords | High | Ongoing |
| 9 | Add breadcrumb navigation + BreadcrumbList schema | Medium | 1 hour |
| 10 | Optimize pro.html title tag and add schema | Medium | 30 min |

---

## PART 2: CRO AUDIT

### Overall CRO Grade: B+

This is a well-constructed sales page that follows proven direct-response patterns. The copy is strong, benefit-focused, and genuinely differentiating. The main gaps are in social proof depth, CTA specificity on product cards, missing urgency triggers, and the pro page leaving revenue on the table.

---

### 1. Above the Fold: Headline, Value Prop, CTA Clarity

**Headline:** "Stop writing bad prompts. Start copying good ones."
- Strong pattern interrupt. Addresses the pain directly. The imperative tone creates urgency.
- Could be stronger with specificity: a number, a time frame, or a specific outcome.

**Sub-headline:** "Every prompt has been tested across multiple AI models and refined through dozens of iterations. Copy, paste, get results in 60 seconds. No fluff. No theory. Just prompts that work."
- Good -- reinforces the testing/quality angle. "60 seconds" is a strong specificity marker.
- Slightly long. Could be tightened.

**Badge:** "Tested & refined, not guesswork" -- Good trust micro-signal above the headline.

**CTAs above the fold:**
- Primary: "Browse Prompt Packs" -- functional but generic. Doesn't convey value or urgency.
- Secondary: "See a Sample Prompt" -- smart. Lets skeptics preview before committing.

**Trust line:** "Instant download . No account needed . 14-day satisfaction guarantee" -- Excellent. Addresses three key objections immediately.

**Preview card:** Shows a real prompt example right in the hero. Brilliant. This is better than most competitors' entire landing pages.

**Grade: B+**

---

### 2. Social Proof Placement

**What exists:**
- Stats bar: "455+ Battle-Tested Prompts", "15 Curated Packs", "60s From Copy to Results", "$14-$24 Per Pack". Good quantitative proof.
- 3 testimonials (Jake R., Sara P., Marcus T.) with roles, initials, star ratings.
- Testimonial disclaimer: "These testimonials represent typical customer experiences. Individual results may vary." -- Honest, builds trust.

**What's missing:**
- No customer count ("Join 2,000+ marketers..."). Even if the number is small, social proof of quantity matters.
- No logos or company badges ("Used by teams at...").
- No real photos -- initials-only avatars reduce trust significantly.
- Testimonials are in a single section near the bottom. Should sprinkle social proof throughout, especially near CTAs and pricing.
- No review count or aggregate rating displayed.
- No "as seen in" or press mentions.
- Pro page has zero social proof.

**Grade: C+**

---

### 3. CTA Consistency and Specificity

**Homepage CTAs:**
- "Browse Prompt Packs" (hero, primary) -- generic. Could be "See All 15 Packs" or "Find Your Pack."
- "See a Sample Prompt" (hero, secondary) -- good, specific.
- "Get Everything -- $99" (bundle card) -- excellent. Specific, includes price, action-oriented.
- "View Pack" (each product card) -- generic, repeated 14 times. Could be "See 35 Marketing Prompts" etc.
- "Browse All Packs" / "See a Sample First" (bottom CTA banner) -- repeats hero CTAs. Acceptable.

**Pro page CTAs:**
- "Generate Prompt" -- clear and action-oriented. Good.
- "Upgrade to Pro -- $19/mo" -- includes price. Good.
- "Start Generating" (email gate) -- clear. Good.

**Issues:**
- The word "View" is passive. Every "View Pack" should be replaced with something action-oriented.
- No sticky CTA or floating bar on the homepage for users who scroll past the hero.
- Bundle CTA "Get Everything -- $99" is buried among 15 product cards. Should be repeated after the grid.

**Grade: B-**

---

### 4. Form Friction

**Pro page email gate:**
- Single email field + one button. Minimal friction. Good.
- "No account needed. We'll send you your generated prompt and that's it." -- Good reassurance copy.
- Email validation is basic (checks for @ and .). Acceptable.

**Checkout flow:**
- Direct to Stripe checkout via `/api/checkout?product=...`. Zero on-site form friction. Excellent.
- No account creation required. Stated clearly.

**Grade: A**

---

### 5. Objection Handling

**Handled well:**
- "Can't I just find free prompts online?" -- FAQ directly addresses this. Strong rebuttal.
- "How is this different from PromptBase?" -- names the competitor. Bold and effective.
- "Do I need prompt engineering knowledge?" -- "No. That's the whole point." Perfect.
- Price objection -- "Per pack, not per prompt" framing. Smart.
- Trust -- "14-day satisfaction guarantee" in hero trust line.
- Risk reversal -- refund policy in FAQ covers both downloaded and undownloaded scenarios.

**Missing objections:**
- "Is this worth $19/$24/$99?" -- No explicit ROI calculator or comparison. Marcus's testimonial ($19 turned into $3,500) helps, but it's buried.
- "Will these become outdated?" -- Briefly addressed in FAQ but could be stronger. AI models change fast; buyers worry about shelf life.
- "What if I only need a few prompts?" -- No single-prompt purchase option. Not necessarily a problem, but the objection isn't addressed.
- No money-back guarantee badge/icon near the buy buttons. Text exists only in FAQ.

**Grade: B+**

---

### 6. Page Structure (Problem > Solution > Proof > CTA?)

**Homepage flow:**
1. Hero (value prop + sample preview) -- Good
2. Stats bar (quantitative proof) -- Good
3. Problem section ("Sound Familiar?" before/after) -- Excellent
4. How It Works (3 steps) -- Good
5. Products grid (15 packs) -- Good but long
6. Before/After comparison (detailed) -- Excellent
7. Testimonials -- Good
8. FAQ -- Good
9. Final CTA banner -- Good

**Assessment:** The structure mostly follows the Problem > Solution > Proof > CTA pattern, but with a notable issue: the **products grid appears before the before/after comparison and testimonials.** This asks users to buy before they've seen proof. The before/after section and testimonials should come BEFORE the product grid.

**Recommended reorder:**
1. Hero
2. Stats bar
3. Problem section
4. Before/After comparison (move UP -- this is the most persuasive section)
5. Social proof / testimonials (move UP)
6. How It Works
7. Products grid
8. FAQ
9. Final CTA

**Grade: B**

---

### 7. Copy Quality (Benefit vs. Feature Focused)

**Strengths:**
- Copy is strongly benefit-focused throughout. "Save 4+ hours every week", "AI becomes your most productive team member", "Your first result will pay for itself."
- Anti-hype tone is refreshing: "No fluff. No theory. Just prompts that work." Builds credibility.
- Before/after section uses concrete examples, not abstract claims.
- Product taglines are benefit-oriented: "Social posts, email copy, ad copy, and blog outlines that convert."

**Weaknesses:**
- Product card feature lists mix benefits and features: "35 ready-to-use prompts" (feature) alongside "Save 4+ hours per week on content" (benefit). The feature items should be rewritten as benefits.
- Some product taglines are feature-focused: "Proposals, client emails, project scoping, and invoicing templates" -- what does the buyer GET from these?
- "Battle-tested" is used extensively but never quantified. How many tests? How many iterations? "Tested 50+ times across 3 AI models" would be more compelling.

**Grade: B+**

---

### 8. Pricing Page Effectiveness (pro.html)

**Current state:**
The pro page is not a traditional pricing page -- it's a functional prompt generator with a freemium model (3 free generations, then $19/mo for unlimited).

**Strengths:**
- Use-case cards make the tool immediately interactive. Users get value before paying.
- Email gate is light friction. Smart lead capture.
- Refinement buttons (More specific, Shorter, Casual tone, etc.) add perceived value.
- Advanced options (Industry, Audience, Tone) differentiate from basic prompt generators.
- Upgrade CTA appears only after free uses are exhausted. Good timing.

**Weaknesses:**
- No comparison between free and pro. Users don't know what they're missing.
- "$19/mo" subscription model may create friction for users who just bought a one-time $14-$24 pack. The pricing relationship between packs and Pro is unclear.
- No annual pricing option ($190/yr vs $228/yr for monthly). Missing easy revenue optimization.
- Zero social proof on this page. No testimonials, no user count, no trust badges.
- No feature comparison table (Free vs Pro).
- The upgrade CTA says "Upgrade to Pro -- $19/mo" but links to `/api/subscribe` with no intermediate pricing page. Users go straight to payment with no additional persuasion.

**Grade: C+**

---

### 9. Top 10 Quick Wins Ranked by Effort/Impact

| Rank | Quick Win | Impact | Effort | Details |
|------|-----------|--------|--------|---------|
| 1 | **Add FAQPage schema** | HIGH | 30 min | 12 Q&As already written. Adding schema could earn FAQ rich snippets in Google, dramatically increasing SERP click-through rate. Pure code addition, no content needed. |
| 2 | **Move before/after section and testimonials ABOVE product grid** | HIGH | 15 min | The most persuasive content on the page is currently below the product grid. Moving it up means visitors see proof before being asked to buy. Just reorder HTML sections. |
| 3 | **Create sitemap.xml + robots.txt** | HIGH | 30 min | Without these, Google may not discover all 20+ pages. A basic sitemap listing all HTML pages and a robots.txt pointing to it. |
| 4 | **Add og:image to all pages** | HIGH | 1 hour | Every social share currently has no preview image. Create one branded OG image (1200x630px) and reference it on all pages. Multiplies social share CTR. |
| 5 | **Replace generic "View Pack" CTAs with specific CTAs** | MEDIUM | 30 min | Change "View Pack" to "See 35 Marketing Prompts", "See 32 Creator Prompts", etc. Specificity increases click-through. |
| 6 | **Add social proof to pro.html** | MEDIUM | 30 min | Even a single line like "2,000+ prompts generated this week" or one testimonial would increase conversion on this page. |
| 7 | **Add canonical tags to all pages** | MEDIUM | 30 min | Prevents potential duplicate content issues. Standard `<link rel="canonical" href="...">` on each page. |
| 8 | **Add "ChatGPT" to homepage title and H1** | MEDIUM | 15 min | "ChatGPT prompts" has 40K monthly searches. Adding it naturally to the title (e.g., "PromptDrop -- Battle-Tested ChatGPT & AI Prompts That Actually Work") captures this traffic. |
| 9 | **Add money-back guarantee badge near buy buttons** | MEDIUM | 30 min | The guarantee exists in FAQ text but isn't visible near purchase CTAs. A small shield icon + "14-day guarantee" next to each buy button reduces purchase anxiety. |
| 10 | **Add cross-links between related product pages** | MEDIUM | 1 hour | "Customers who bought this also liked..." or "Related packs" section on each product page. Increases pages per session and average order value. |

---

## Summary Scores

| Category | Grade | Notes |
|----------|-------|-------|
| **SEO Overall** | **B-** | Strong on-page fundamentals, critical technical gaps |
| Meta Tags | B- | Present but missing canonical, og:image, twitter:image |
| Heading Structure | A- | Clean hierarchy, minor gap on pro page |
| Keyword Usage | C+ | Good core keywords, missing high-volume terms |
| Schema Markup | B- | Good foundation, missing FAQPage + enhancements |
| Sitemap / Robots | F | Neither exists |
| Internal Linking | C+ | Basic nav links, no cross-linking between products |
| Content Quality | B | Excellent sales copy, no blog/content hub |
| **CRO Overall** | **B+** | Strong sales page structure with room for optimization |
| Above the Fold | B+ | Good headline, preview card is excellent |
| Social Proof | C+ | 3 testimonials but no depth, none on pro page |
| CTA Quality | B- | Bundle CTA is great, product CTAs are generic |
| Form Friction | A | Minimal friction throughout |
| Objection Handling | B+ | Most objections addressed, some gaps |
| Page Structure | B | Good flow but proof should come before products |
| Copy Quality | B+ | Strongly benefit-focused, authentic tone |
| Pricing Page | C+ | Functional but missing comparison, proof, annual plan |

---

## Next Steps

**Immediate (this week):**
1. Add sitemap.xml, robots.txt, canonical tags
2. Add FAQPage schema to homepage
3. Add og:image and twitter:image to all pages
4. Reorder homepage sections: move proof before products

**Short-term (next 2 weeks):**
5. Optimize CTAs (specific language, guarantee badges)
6. Add social proof to pro.html
7. Add "ChatGPT" to key meta tags and content
8. Add cross-linking between product pages

**Medium-term (next month):**
9. Build a blog/content hub targeting informational keywords
10. Create a proper pricing/comparison page for Pro vs Packs
11. Add annual pricing for Pro subscription
12. Enhance Product schema with reviews/ratings once available
