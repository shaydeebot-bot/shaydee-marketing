# Manual Setup Checklist

Things that require human action (API keys, accounts, deployments). Check off as you complete them.

---

## Vercel Environment Variables

### MentionPulse (waitlist form fix)
- [ ] Create a Resend Audience in the [Resend dashboard](https://resend.com/audiences)
- [ ] Set `RESEND_API_KEY` in Vercel project settings (you already have this key)
- [ ] Set `RESEND_AUDIENCE_ID` in Vercel project settings (from the audience you just created)
- [ ] Redeploy MentionPulse landing to pick up the new `api/waitlist.js` serverless function

### AskDash
- [ ] Run `cd client && npm install && npm run build` to verify pre-rendered HTML is generated
- [ ] Deploy the updated build to verify public pages have real HTML content

---

## Custom Domains (blocks all marketing launches)

- [ ] **MentionPulse** — buy/configure domain → point to Vercel → update BRAND-CONTEXT.md URL placeholder
- [ ] **LearnFlow** — buy/configure domain → point to Vercel → update BRAND-CONTEXT.md URL placeholder
- [ ] **BrandNamer** — buy/configure domain → update BRAND-CONTEXT.md URL placeholder
- [ ] **AskDash** — configure askdash.io (if reserved) → update BRAND-CONTEXT.md URL placeholder
- [ ] **PromptPacks** — verify promptdrop.store is live and working

Once domains are live, update the Product Readiness Matrix in MARKETING-PLAN.md.

---

## Social Media Accounts

### Twitter/X (required for auto-posting)
- [ ] Create a Twitter/X account for Shaydee / your brand
- [ ] Apply for a [Twitter Developer Account](https://developer.twitter.com/)
- [ ] Create a Twitter App and get API keys
- [ ] Set in `Shaydee Marketing/posting/.env`:
  - `TWITTER_API_KEY`
  - `TWITTER_API_SECRET`
  - `TWITTER_ACCESS_TOKEN`
  - `TWITTER_ACCESS_SECRET`

### Reddit (required for auto-posting)
- [x] Applied for Reddit API access (waiting for approval)
- [ ] Once approved, set in `Shaydee Marketing/posting/.env`:
  - `REDDIT_CLIENT_ID`
  - `REDDIT_CLIENT_SECRET`
  - `REDDIT_USERNAME`
  - `REDDIT_PASSWORD`
- [ ] Build karma on the account before posting (some subs require minimum karma)

### LinkedIn (required for auto-posting)
- [ ] First run of `posting/linkedin.js` will open a browser for manual login
- [ ] Login once — Playwright saves the session for future runs
- [ ] No API keys needed (uses browser automation)

### Product Hunt
- [ ] Create a Product Hunt maker account
- [ ] Draft listing copy is in `pipeline-runs/2026-03-19/` (scheduled for Friday 3/21)
- [ ] Do NOT submit until custom domains are live

---

## Analytics & Tracking (flagged by SEO audit)

### Google Search Console
- [ ] Register all domains once they're live
- [ ] Submit sitemaps for each site

### Google Analytics 4
- [ ] Verify GA4 is installed on: MentionPulse, LearnFlow, PromptPacks, AskDash, BrandNamer
- [ ] Set up conversion events: signup, waitlist join, purchase, CTA click

### Bing Webmaster Tools
- [ ] Register all domains
- [ ] Submit sitemaps

---

## Marketing Dashboard Setup

### Supabase
- [x] Created Supabase project "shaydee-marketing" (ref: phbbgcnppwijxhyoeuhp)
- [x] Ran schema SQL — 3 tables (projects, accounts, posts) + indexes + seed data + RLS policies
- [x] Grabbed API keys (anon + service_role)

### Dashboard Environment Variables
- [x] Created `dashboard/.env.local` with all Supabase keys
- [x] Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` on Vercel

### Deploy Dashboard to Vercel
- [x] Deployed via Vercel CLI — live at https://dashboard-eta-seven-12.vercel.app
- [x] Verified dashboard loads with 4 test posts in queue
- [ ] (Optional) Add custom domain for dashboard (e.g., marketing.yourdomain.com)

### Test Dashboard
- [x] Tested locally on port 3456
- [x] Verified post queue, calendar, accounts pages load
- [x] Tested ingestion endpoint with 4 posts — all created successfully

### Wire Up Auto-Poster to Dashboard
- [ ] Update auto-poster scripts to read approved posts from dashboard API instead of markdown files
- [ ] Add cron job to check for approved posts and publish them at scheduled times

---

## Auto-Posting Setup

- [ ] `cd "C:\Users\Adam\Desktop\Shaydee Marketing\posting" && npm install`
- [ ] Copy `.env.example` to `.env` and fill in all API keys (once Twitter + Reddit approved)
- [ ] Test with dry-run: `node post.js --date 2026-03-19 --dry-run`
- [ ] Test individual platforms: `node twitter.js --file ../pipeline-runs/2026-03-19/social-content-plan.md --dry-run`

---

## Task Scheduler (daily autonomous runs)

- [x] Created "ShaydeeMarketing" task — runs daily at 9:00 AM
- [x] Verified with `schtasks /query /tn "ShaydeeMarketing"` — next run 3/20/2026 9:00 AM
- [ ] (Optional) On Linux dual-boot: add `run-marketing.sh` to crontab

---

## OG Images

- [x] SVG placeholders created for all 5 products
- [x] Converted to PNG (1200x630) via Sharp
- [ ] Verify OG images load correctly with [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and [Twitter Card Validator](https://cards-dev.twitter.com/validator) (once domains are live)

---

## Nice-to-Have (not blocking)

- [ ] Set up email marketing (ConvertKit, Resend, or Loops) for welcome sequences
- [ ] Create a shared content calendar in Notion/Google Sheets for visibility
- [ ] Set up UTM parameter templates for consistent tracking
- [ ] Create branded link shortener for social posts (e.g., dub.co)

---

*Last updated: 2026-03-20*
