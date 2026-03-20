# BrandNamer -- Combined SEO + CRO Audit

**Date:** 2026-03-19
**URL:** https://www.brandnamer.io
**Stack:** Next.js 16, React 19, Tailwind CSS 4, Anthropic Claude API, Vercel hosting
**Auditor:** Shaydee Marketing -- SEO & CRO Specialist

---

## PART 1: SEO AUDIT

### Overall SEO Grade: B+

BrandNamer has strong SEO fundamentals in place -- proper meta tags, schema markup, sitemap, blog content, and niche landing pages. The gaps are in missing per-page canonical tags, incomplete Open Graph coverage on sub-pages, no structured data on blog posts, and limited internal linking depth.

---

### 1. Meta Tags

**Homepage (layout.tsx -- global defaults):**
- Title: "BrandNamer -- Free AI Startup Name Generator with Domain Check" -- Good. 63 characters, includes primary keyword, has a clear value prop.
- Description: "Get 10 unique, brandable startup names with live .com domain availability in 30 seconds. Free AI brand name generator -- no account needed." -- Good. 139 characters, includes CTA-like language, targets "brand name generator."
- Keywords meta tag: Present ("brand name generator, startup name generator, AI business name, domain name checker, company name ideas, brandable names"). Note: Google ignores the keywords meta tag, but it does not hurt.
- OG tags: Title, description, image, type, siteName -- all present and correct.
- Twitter cards: card (summary_large_image), site (@BrandNamer_io), title, description, images -- all present.
- Language attribute: `lang="en"` set on `<html>` -- correct.
- metadataBase set to `https://www.brandnamer.io` -- correct.
- Canonical: Set to `/` via `alternates.canonical` in layout.tsx. However, this sets the canonical for ALL pages to `/` because it is in the root layout, not overridden per page. This is a significant issue -- every sub-page (blog, about, contact, generator niches) inherits a canonical pointing to the homepage unless Next.js handles this via page-level metadata merging.

**Sub-page meta coverage:**
| Page | Title | Description | OG | Canonical |
|------|-------|-------------|-----|-----------|
| About | Yes | Yes | No (inherits global) | Missing override |
| Blog index | Yes | Yes | No | Missing override |
| Blog posts | Yes | Yes | No | Missing override |
| Contact | Yes | Yes | No | Missing override |
| Privacy | Yes | Yes | No | Missing override |
| Terms | Yes | Yes | No | Missing override |
| Generator/[niche] | Yes (dynamic) | Yes (dynamic) | Partial (title + desc, no image) | Missing override |

**Issues found:**
- Sub-pages do not define their own OG images. They all fall back to `/og-image.png`, which is fine for social sharing but not optimal for niche pages.
- Generator niche pages define openGraph but omit `images`, `siteName`, and `type` fields.
- No Twitter card overrides on sub-pages -- they inherit global cards, which is acceptable but not ideal for niche pages.
- Canonical tag inheritance from layout.tsx may cause all pages to report `canonical: /` -- needs verification in rendered output.

**Recommendations:**
1. Add per-page canonical URLs via `alternates: { canonical: '/about' }` etc. on every page.
2. Add OG image to generator niche page metadata.
3. Consider unique OG images per niche page for better social click-through.

---

### 2. Heading Structure (H1-H6 Hierarchy)

**Homepage:**
- H1: "Name your startup in 30 seconds." -- Good. Single H1, descriptive, includes implicit keyword.
- H2: "Common questions" (FAQ section) -- Good.
- No H3-H6 visible on the page.
- The "How it works" section uses 01/02/03 labels with `<span>` tags, not headings. This is fine for visual design but misses an opportunity to add an H2 like "How it works."

**About page:**
- H1: "About BrandNamer" -- Good.
- H2: "Why BrandNamer exists," "How it works," "How we keep it free," "What we don't do," "Get in touch" -- Good hierarchy.

**Blog index:**
- H1: "Blog" -- Acceptable but not keyword-rich. Could be "Startup Naming Guides & Brand Name Tips."
- H2: Individual post titles -- Good.

**Generator niche pages:**
- H1: Dynamic, e.g., "AI Brand Name Generator for Fintech Startups" -- Excellent. Keyword-rich and unique per niche.
- H2: Section headings within the body copy -- Good hierarchy.

**Blog posts:**
- H1: Post title -- Good.
- H2/H3: Used within markdown content -- Good.

**Issues found:**
- Homepage is light on heading hierarchy. Only H1 and one H2 across the entire page. The "How it works" section, social proof section, and form section lack semantic headings.
- Blog index H1 is too generic ("Blog").

**Recommendations:**
1. Add an H2 to the "How it works" section on the homepage.
2. Add an H2 above the form section, e.g., "Generate Your Brand Name."
3. Change blog index H1 to something keyword-rich: "Startup Naming Guides."

---

### 3. Keyword Usage and Target Keywords

**Primary keyword coverage on homepage:**
- "brand name generator" -- present in meta description and tag line badge ("Free AI Brand Name Generator").
- "startup name generator" -- present in title tag.
- "AI name generator" -- not explicitly present on-page. Partially covered by "AI-generated names."
- "domain availability" -- present in sub-headline copy.
- "company name generator" -- not present on-page.

**Keyword density observations:**
- The homepage is relatively light on keyword-dense copy because it is a tool-first page (form + results). The FAQ section provides some keyword coverage, but the questions use natural language rather than keyword-rich phrasing.
- The generator niche pages are keyword-rich with 800-1200 words of original, topical content each. These are the strongest SEO assets on the site.
- Blog posts are 1500-2500 words with good keyword targeting per topic.

**Missing keyword opportunities:**
- No content targeting "business name generator" (high volume, closely related).
- No content targeting "free business name generator" (transactional intent).
- No content targeting "brand name ideas" (informational intent).
- No content targeting "company name checker" or "business name checker."
- No content targeting "domain name generator" (adjacent intent).

---

### 4. Schema Markup

**Present:**
- `WebApplication` schema -- correct type, includes name, URL, description, applicationCategory, offers (free), featureList, screenshot.
- `Organization` schema -- name, URL, logo, contactPoint. sameAs is an empty array (should be populated with social profiles once they exist).
- `FAQPage` schema -- 5 questions with answers, matching the on-page FAQ. Correct implementation.
- `BreadcrumbList` schema on generator niche pages -- correct 3-level breadcrumb.

**Missing:**
- No `Article` or `BlogPosting` schema on blog posts. This is a significant miss -- blog posts are eligible for rich snippets, "People also ask" inclusion, and enhanced SERP display with article schema.
- No `HowTo` schema for the "How it works" section. This could surface as a rich result for "how to generate brand names" queries.
- No `SoftwareApplication` schema variant with aggregateRating (would require collecting reviews).
- No `LocalBusiness` or `Person` schema (not strictly needed for a tool site).
- The `Organization.sameAs` array is empty -- should include Twitter/X profile URL when available.

**Recommendations:**
1. Add `BlogPosting` schema to all blog post pages with headline, datePublished, dateModified, author, and description.
2. Add `HowTo` schema to the homepage "How it works" section.
3. Populate `Organization.sameAs` with the Twitter handle URL.
4. Consider adding `Review` schema if user testimonials are collected.

---

### 5. Sitemap and robots.txt

**robots.txt:**
```
User-agent: *
Allow: /
Sitemap: https://www.brandnamer.io/sitemap.xml
```
- Correct and functional. Allows all crawlers, references sitemap.

**Sitemap (app/sitemap.ts):**
- Dynamically generated via Next.js `MetadataRoute.Sitemap`.
- Includes: homepage (priority 1), blog index (0.8), about (0.5), contact (0.5), privacy (0.3), terms (0.3).
- Includes 7 blog post URLs (priority 0.7).
- Includes 10 niche generator pages (priority 0.8).
- All URLs use `lastModified: new Date()` which updates on every build. This is fine for SSG but means the sitemap always reports "today" as the modification date, which slightly reduces its signal value.
- Total: 21 URLs in sitemap -- appropriate for the site's size.

**Issues:**
- No `changeFrequency` granularity issues -- correctly set per page type.
- Consider adding `lastModified` dates that reflect actual content changes rather than build dates.

---

### 6. Internal Linking

**Current internal link structure:**
- NavBar: Home, Blog, About, "Generate free" (links to `/#generate`).
- Footer: About, Contact, Privacy, Terms.
- Blog index links to all blog posts.
- Generator niche pages link to related niche pages (3 per page) and related blog posts (2 per page).
- Blog posts link back to the homepage generator via CTA links.

**Issues found:**
- No internal links from the homepage to generator niche pages. The niche pages are orphaned from the homepage -- discoverable only via sitemap or direct URL. This is a significant missed SEO opportunity since these are the highest-value landing pages for long-tail keywords.
- No internal links from blog posts to generator niche pages. Blog posts about SaaS naming should link to `/generator/saas`, etc.
- Footer does not include Blog link.
- No "breadcrumb" navigation visible on any page (schema breadcrumbs exist on niche pages but are not rendered as visible UI).
- About page links to Contact page but no other pages.

**Recommendations:**
1. Add a "Name generators by industry" section to the homepage (below the FAQ) linking to all 10 niche pages. This is the single highest-impact SEO change available.
2. Add contextual internal links from blog posts to relevant niche generator pages.
3. Add visible breadcrumb navigation on niche pages and blog posts.
4. Add Blog to the footer links.
5. Add a "Related generators" section to the blog post template.

---

### 7. Content Quality for Search

**Strengths:**
- Generator niche pages have 800-1200 words of original, expert-level content. Each page includes unique intro, 4 body paragraphs with specific naming advice, example names with reasoning, related niche links, and related blog posts. This is excellent topical authority content.
- Blog posts are 1500-2500 words with original, non-generic advice. Content reads as genuinely knowledgeable rather than AI-filler. Topics target real search queries.
- FAQ content is original and directly useful.

**Weaknesses:**
- Homepage is thin on indexable text content. Most content is in the form UI and dynamically rendered results. The FAQ provides ~300 words. For a page targeting "brand name generator," more static content would help.
- No glossary or resource page (e.g., "Naming terms explained," "Domain TLD guide").
- Blog post dates are all within March 2026 -- a burst of publishing that looks unnatural. Spacing publish dates would appear more organic.
- No author attribution on blog posts (affects E-E-A-T signals).

---

### 8. Target Keywords with Estimated Difficulty

| # | Target Keyword | Monthly Volume (est.) | Difficulty | Current Ranking | Status |
|---|---------------|----------------------|------------|----------------|--------|
| 1 | brand name generator | 22,000 | High | Unknown | Targeted in title tag |
| 2 | startup name generator | 8,100 | Medium-High | Unknown | Targeted in title tag |
| 3 | AI name generator | 6,600 | Medium | Unknown | Partially covered |
| 4 | business name generator | 40,000 | Very High | Unknown | Not targeted |
| 5 | company name ideas | 12,000 | Medium | Unknown | In keywords meta only |
| 6 | brand name ideas | 5,400 | Medium | Unknown | Not targeted |
| 7 | domain name checker | 18,000 | High | Unknown | Not targeted on-page |
| 8 | SaaS company name ideas | 1,300 | Low-Medium | Unknown | Blog post targets this |
| 9 | fintech startup names | 480 | Low | Unknown | Niche page targets this |
| 10 | AI startup name generator | 720 | Low-Medium | Unknown | Blog post targets this |

**Recommendations:**
1. Create a dedicated page targeting "business name generator" -- this is the highest-volume keyword in the category.
2. Add "business name ideas" content to the homepage or create a dedicated ideas gallery page.
3. Add a "domain name checker" angle to copy -- BrandNamer already does this but does not explicitly target the keyword.

---

### 9. Additional Schema Markup Recommendations

1. **BlogPosting schema** on each blog post -- headline, datePublished, dateModified, author (name + url), publisher (Organization ref), image, description. Enables rich snippets in search results.
2. **HowTo schema** on homepage -- 3 steps matching the "How it works" section. Can trigger how-to rich results.
3. **ItemList schema** on the blog index -- list of blog posts with position, name, url. Helps Google understand the blog structure.
4. **Product schema** (free tool variant) with offers.price = 0, as an alternative/supplement to WebApplication.
5. **VideoObject schema** if a demo video is added (recommended for CRO as well).

---

### SEO Summary

| Category | Score | Notes |
|----------|-------|-------|
| Meta tags | A- | Strong foundations, missing per-page canonicals and OG on sub-pages |
| Heading structure | B | Good H1 usage, sparse H2-H6 on homepage |
| Keyword targeting | B | Primary keywords covered, several high-value gaps |
| Schema markup | B+ | WebApplication, FAQ, Breadcrumb present; missing BlogPosting, HowTo |
| Sitemap/robots.txt | A | Correct, comprehensive |
| Internal linking | C+ | Major gap: niche pages not linked from homepage |
| Content quality | A- | Niche pages and blog posts are strong; homepage thin |
| Technical SEO | A | Next.js SSG, fast loading, clean URLs, proper lang attr |

**Overall: B+**

---

## PART 2: CRO AUDIT

### Overall CRO Grade: B+

BrandNamer has a well-structured conversion funnel for its primary action (generate names -> check domains -> register via affiliate link). The above-the-fold messaging is clear, the form is low-friction, and the results experience is engaging. Gaps exist in social proof depth, objection handling, and post-generation conversion optimization.

---

### 1. Above-the-Fold: Headline, Value Prop, CTA Clarity

**Headline:** "Name your startup in 30 seconds."
- Clear, specific, time-bound. Excellent headline. The italic accent on "in 30 seconds" draws the eye to the speed claim.
- The badge above ("Free AI Brand Name Generator") provides category context without cluttering the headline.

**Value proposition (sub-headline):** "12 AI-generated names with live domain availability -- checked in real time. No account needed."
- Hits three key points: quantity (12 names), feature (domain availability), friction reducer (no account).
- Could be stronger by adding a benefit rather than just features. E.g., "Find a brandable name with an available .com -- in 30 seconds."

**CTA:** The form is visible just below the fold on desktop. On mobile, users need to scroll 1-2 screens to reach it.
- The "Generate free" CTA in the navbar is smart -- it anchor-links to `#generate`, providing a persistent entry point.
- The primary submit button says "Generate Names" -- clear and action-oriented.

**Social proof (above the fold):** "47,312+ names generated - 2,400+ founders - Free forever"
- Present and well-placed directly below the sub-headline.
- Numbers are specific enough to feel real but round enough to suggest they are hardcoded rather than live. If these are real numbers, consider making them dynamic.

**Rating: A-**
The only miss is that the form is not fully above the fold on mobile. Consider reducing vertical spacing between hero text and form on mobile breakpoints.

---

### 2. Social Proof Placement

**Current social proof elements:**
1. Stats bar: "47,312+ names generated - 2,400+ founders - Free forever" -- placed above the fold, below sub-headline. Good.
2. Fazier "Featured" badge in footer. Low visibility, minimal impact.
3. No testimonials anywhere on the site.
4. No logos of companies that have used the tool.
5. No user-generated content or examples of successful names that became real companies.
6. No press mentions or "as seen in" bar.
7. No star ratings or review scores.

**Issues:**
- Social proof is concentrated in a single stats bar. There is no narrative social proof (quotes from founders who found their name using BrandNamer).
- The Fazier badge is buried in the footer where almost no one will see it.
- No social proof near the CTA (form submit button) -- this is where it matters most.

**Recommendations:**
1. Add 2-3 short founder testimonials between the form and FAQ section. Even informal ones like "Found our .com in my first batch -- launched two weeks later. -- @founderhandle"
2. Move or duplicate the Fazier badge to a more visible location.
3. Add a "Names that shipped" section showing real companies that were named using BrandNamer (requires collecting this data).
4. Add a micro-testimonial directly below the form submit button.

**Rating: C+**

---

### 3. CTA Consistency and Specificity

**Primary CTA flow:**
1. NavBar: "Generate free" (anchor link to form) -- good specificity.
2. Form submit: "Generate Names" -- clear, action-oriented.
3. Results cards: "Register .com ->" / "Search Namecheap ->" -- clear, contextual.
4. Hosting upsell card: "Get .com for $6.79 ->" -- specific price, action-oriented.
5. Urgency nudge: "Available domains can be registered by anyone at any time -- secure yours before it's gone" -- effective urgency copy.

**Issues:**
- The "Generate Names" button is disabled and gray when the form is empty, but there is no placeholder state or micro-copy explaining what to do. New visitors may not immediately understand the interaction.
- After results are generated, there is no clear "next step" CTA guiding users to register a domain beyond the individual card CTAs. A consolidated "Register your favorite" CTA after the results grid would reinforce the action.
- Blog posts and niche pages have internal CTAs linking back to the generator, but these are text links, not styled buttons. They are easy to miss.

**Rating: B+**

---

### 4. Form Friction

**Form fields:**
1. "What does your product do?" -- required, text input with placeholder. Good.
2. "Keywords" -- optional, text input. Good.
3. "Vibe" -- optional, text input with creative placeholder. Good.
4. "Naming style" -- 4-option selector (Professional, Playful, Technical, Minimal). Good UX with descriptions.
5. "Name length" -- 3-option selector (Short, Medium, Any). Good.
6. Submit button: "Generate Names"

**Friction assessment:**
- Only 1 required field. Very low friction. This is optimal for a free tool.
- Quick-fill chips ("AI SaaS tool," "E-commerce store," etc.) are excellent for reducing input friction and guiding new users.
- Style and length selectors use buttons instead of dropdowns -- better UX, fewer clicks.
- No account, no email, no sign-up -- zero registration friction.
- Rate limit counter ("X of 5 free generations remaining today") is shown below the form. Good transparency.

**Issues:**
- The vibe field placeholder is creative ("cozy cabin, cyberpunk neon, luxury minimalism, tropical sunset") but may confuse users who do not understand what "vibe" means in this context. A tooltip or one-line explanation would help.
- No validation feedback on the required field -- the button is simply disabled when empty. A subtle "Describe your product to get started" message would guide users.

**Rating: A-**

---

### 5. Objection Handling

**Objections addressed:**
1. "Is this free?" -- addressed in hero ("Free AI Brand Name Generator"), social proof ("Free forever"), FAQ ("Yes -- 5 free generations per day, no account needed"), and About page.
2. "Are the domains really available?" -- addressed in FAQ ("Domain badges are checked in real-time via RDAP").
3. "Can I use these names commercially?" -- addressed in FAQ with trademark search recommendation.
4. "What makes a good brand name?" -- addressed in FAQ.
5. "How does AI generate names?" -- addressed in FAQ.

**Objections NOT addressed:**
1. "Will I get the same names as other people?" -- The name history dedup feature exists but is not communicated to users.
2. "Why only 5 per day?" -- The limit modal says "come back tomorrow" but does not explain why the limit exists.
3. "Are these names trademarked?" -- Partially addressed in FAQ but could be more prominent. This is a real fear.
4. "Why should I trust this over Namelix / Shopify's generator / other tools?" -- No competitive differentiation on the page.
5. "What if I don't like any of the names?" -- The "try a different style" feature exists post-generation but is not previewed before generation.

**Rating: B-**

---

### 6. Page Structure (Problem -> Solution -> Proof -> CTA)

**Current structure:**
1. Badge (category label) -- Good opener.
2. Headline + sub-headline (Solution) -- Leads with the solution rather than the problem.
3. Social proof stats -- Good placement.
4. How it works (3 steps) -- Good.
5. Form card (CTA) -- Good placement.
6. Results area -- Core product experience.
7. Urgency nudge + style retry + share -- Post-conversion engagement.
8. FAQ -- Objection handling.
9. Footer.

**Assessment:**
The page structure is Solution -> Proof -> CTA -> FAQ. The Problem step is missing. There is no section that empathizes with the pain of naming a startup -- the weeks of brainstorming, the frustration of finding every .com taken, the anxiety of choosing wrong. The About page has this content ("Naming a startup shouldn't take weeks...") but the homepage does not.

Adding a brief "problem" section above the hero -- or integrating it into the headline -- would strengthen the emotional hook. E.g., "Spent weeks brainstorming names? Every .com already taken?" before "Name your startup in 30 seconds."

**Rating: B**

---

### 7. Copy Quality (Benefit vs. Feature Focused)

**Homepage copy assessment:**
- Hero headline: Benefit-focused ("Name your startup in 30 seconds") -- the benefit is speed.
- Sub-headline: Feature-focused ("12 AI-generated names with live domain availability"). Could be reframed as: "Find a brandable name with an available .com -- before your competitor does."
- Social proof: Feature-focused (counts). Could add benefit framing: "47,312+ names generated -- and counting."
- FAQ: Mix of benefit and feature. Generally well-written.

**Niche page copy:**
- Excellent quality. Deep, specific, authoritative content that addresses real naming challenges. Not generic AI filler. These read like they were written by someone who has actually named companies. The examples with reasoning are particularly strong.

**Blog post copy:**
- Strong quality. Long-form, specific advice with real examples. Good use of the "BrandNamer" tool name without being overly promotional.

**Issues:**
- The homepage is feature-heavy. The core value prop -- "stop wasting weeks on naming, find your name in seconds" -- is implicit rather than explicit.
- No emotional copy on the homepage. Naming a startup is an emotional decision. The copy is purely rational.

**Rating: B+**

---

### 8. Pricing Page Effectiveness

BrandNamer is free with no paid tier, so there is no pricing page. The monetization is via Namecheap affiliate links and Google AdSense.

**Observations:**
- The free model is clearly communicated. No bait-and-switch feeling.
- The 5/day limit creates artificial scarcity that could drive urgency but also frustration.
- The Namecheap upsell card ("Get .com for $6.79 ->") is well-placed between result rows and has specific pricing.
- The hosting upsell card is contextually relevant -- it appears only after results are generated.
- Domain registration CTAs on each name card are well-designed ("Register .com ->" for available, "Search Namecheap ->" for taken).

**Rating: B+ (as a free tool with affiliate monetization)**

---

### 9. Limit Modal and Conversion at Limit

When users hit the 5/day limit, they see a modal:
- "Daily limit reached / You've used your 5 free generations today. / Your limit resets at midnight -- come back tomorrow for 5 more."
- Single "Got it" button.

**Issues:**
- This is a dead end. The user is told to come back tomorrow with no alternative action.
- No email capture ("Get notified when your limit resets" or "Get unlimited generations for $X/mo").
- No upsell to a paid tier (none exists, but this is where one would convert best).
- No suggestion to share for extra generations (viral loop).
- No redirect to saved names or the blog (keep them on site).

**Recommendation:** Even without a paid tier, this modal should offer an alternative action -- "Browse our naming guides" (link to blog), "Save your favorites for later," or "Share BrandNamer and get 5 more" (viral growth mechanic).

---

### 10. Top 5 Quick Wins (Ranked by Effort/Impact)

| # | Quick Win | Impact | Effort | Priority |
|---|-----------|--------|--------|----------|
| 1 | **Add niche page links to homepage.** Create a "Name generators by industry" grid below the FAQ linking to all 10 niche pages. Massive internal linking improvement. | High | Low (1-2 hours) | P1 |
| 2 | **Add BlogPosting schema to blog posts.** Add structured data with headline, datePublished, author, publisher. Enables rich snippets in SERPs. | High | Low (1-2 hours) | P1 |
| 3 | **Fix canonical tags per page.** Override the layout-level canonical on each sub-page to point to its own URL. Prevents all pages from reporting canonical = homepage. | High | Low (30 min) | P1 |
| 4 | **Add 2-3 founder testimonials near the form.** Even short quotes with Twitter handles. Dramatically increases social proof near the conversion point. | Medium-High | Low (1 hour, once quotes are collected) | P2 |
| 5 | **Transform the limit modal into a conversion point.** Add "Share for 5 more," email capture, or at minimum link to blog/saved names instead of a dead-end "Got it" button. | Medium-High | Low (1-2 hours) | P2 |

---

### Additional CRO Recommendations (Lower Priority)

6. **Add a problem-statement section** above or within the hero: empathize with the naming pain before presenting the solution.
7. **Rewrite sub-headline to be benefit-focused:** "Find a name worth building on -- with an available .com" instead of listing features.
8. **Add micro-copy below the submit button:** "No account needed. Results in ~10 seconds." to reduce anxiety.
9. **Make niche page CTAs more prominent:** Use styled buttons instead of text links for the "Generate names for your [niche] startup" call-to-action.
10. **Add a "Names that shipped" case study section** showing real companies named using BrandNamer.
11. **Show the "try a different style" option BEFORE generation** -- reduces perceived risk of a bad batch.
12. **Add exit-intent behavior on the limit modal** -- if user tries to close the tab, offer one more generation or email capture.

---

## COMBINED SCORECARD

| Area | Grade | Key Issue |
|------|-------|-----------|
| Meta tags & technical SEO | A- | Canonical tag inheritance, sub-page OG gaps |
| Content & keywords | B+ | Strong niche pages, homepage thin on text, keyword gaps |
| Schema markup | B+ | Good foundation, missing BlogPosting and HowTo |
| Internal linking | C+ | Niche pages orphaned from homepage |
| Sitemap & crawlability | A | Fully functional |
| Above-the-fold messaging | A- | Clear headline, form slightly below fold on mobile |
| Social proof | C+ | Stats bar only, no testimonials |
| CTA flow | B+ | Good primary flow, weak at limit boundary |
| Form UX | A- | Low friction, good quick-fills |
| Objection handling | B- | Core objections covered, competitive diff missing |
| Page structure | B | Missing problem framing |
| Copy quality | B+ | Feature-heavy on homepage, excellent on niche pages |

**Overall SEO: B+**
**Overall CRO: B+**

---

## Next Steps

The three highest-ROI actions to take immediately:

1. **Internal linking from homepage to niche pages** -- unlocks the SEO value of 10 keyword-rich landing pages that are currently orphaned.
2. **Fix canonical tags** -- prevents search engines from collapsing all pages to the homepage.
3. **Add BlogPosting schema** -- enables rich snippets on 7 blog posts that are already well-written and keyword-targeted.

These three changes alone would likely move the SEO grade from B+ to A-.

For CRO, the two most impactful moves are adding social proof testimonials near the form and converting the limit modal from a dead end into a growth mechanism.
