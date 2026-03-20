/**
 * Reddit Auto-Poster
 *
 * Reads a structured content file and posts to Reddit via snoowrap.
 *
 * Content file format (markdown):
 *   ## self-post
 *   subreddit: SaaS
 *   title: How we automated our marketing
 *   ---
 *   Body text of the post goes here.
 *   Multiple lines are fine.
 *
 *   ## comment
 *   url: https://reddit.com/r/startups/comments/abc123/some_post
 *   ---
 *   This is the comment body.
 *
 * Usage:
 *   node reddit.js <content-file> [--dry-run]
 */

const fs = require('fs');
const path = require('path');
const Snoowrap = require('snoowrap');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const LOG_FILE = path.join(__dirname, 'posting-log.json');

// Rate limiter — enforce minimum gap between API calls
const RATE_LIMIT_MS = 10_000; // 10 seconds between posts
let lastCallTime = 0;

async function rateLimit() {
  const now = Date.now();
  const elapsed = now - lastCallTime;
  if (elapsed < RATE_LIMIT_MS) {
    const wait = RATE_LIMIT_MS - elapsed;
    console.log(`  Rate limiting: waiting ${(wait / 1000).toFixed(1)}s...`);
    await new Promise(r => setTimeout(r, wait));
  }
  lastCallTime = Date.now();
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function loadLog() {
  if (fs.existsSync(LOG_FILE)) {
    return JSON.parse(fs.readFileSync(LOG_FILE, 'utf-8'));
  }
  return [];
}

function saveLog(entries) {
  fs.writeFileSync(LOG_FILE, JSON.stringify(entries, null, 2));
}

function appendLog(entry) {
  const log = loadLog();
  log.push(entry);
  saveLog(log);
}

// ---------------------------------------------------------------------------
// Content parser
// ---------------------------------------------------------------------------

function parseContentFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const blocks = [];
  const sections = raw.split(/^## /m).filter(Boolean);

  for (const section of sections) {
    const lines = section.trim().split('\n');
    const typeLine = lines.shift().trim().toLowerCase();

    if (typeLine === 'self-post') {
      const body = lines.join('\n');
      const subredditMatch = body.match(/^subreddit:\s*(.+)/m);
      const titleMatch = body.match(/^title:\s*(.+)/m);
      const bodyParts = body.split(/^---$/m);
      const postBody = bodyParts.length > 1 ? bodyParts.slice(1).join('---').trim() : '';

      if (!subredditMatch || !titleMatch) {
        console.warn('Skipping self-post block: missing subreddit or title');
        continue;
      }

      blocks.push({
        type: 'self-post',
        subreddit: subredditMatch[1].trim(),
        title: titleMatch[1].trim(),
        body: postBody,
      });
    } else if (typeLine === 'comment') {
      const body = lines.join('\n');
      const urlMatch = body.match(/^url:\s*(.+)/m);
      const bodyParts = body.split(/^---$/m);
      const commentBody = bodyParts.length > 1 ? bodyParts.slice(1).join('---').trim() : '';

      if (!urlMatch) {
        console.warn('Skipping comment block: missing url');
        continue;
      }

      blocks.push({
        type: 'comment',
        url: urlMatch[1].trim(),
        body: commentBody,
      });
    }
  }

  return blocks;
}

// ---------------------------------------------------------------------------
// Posting functions
// ---------------------------------------------------------------------------

function getClient() {
  const { REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USERNAME, REDDIT_PASSWORD } = process.env;
  if (!REDDIT_CLIENT_ID || !REDDIT_CLIENT_SECRET || !REDDIT_USERNAME || !REDDIT_PASSWORD) {
    throw new Error('Missing Reddit API credentials in .env');
  }
  return new Snoowrap({
    userAgent: 'ShaydeeMarketing/1.0.0',
    clientId: REDDIT_CLIENT_ID,
    clientSecret: REDDIT_CLIENT_SECRET,
    username: REDDIT_USERNAME,
    password: REDDIT_PASSWORD,
  });
}

async function postSelfPost(client, subreddit, title, body, dryRun) {
  if (dryRun) {
    console.log('[DRY RUN] Would post to r/' + subreddit + ':');
    console.log(`  Title: "${title}"`);
    console.log(`  Body: "${body.slice(0, 100)}${body.length > 100 ? '...' : ''}"`);
    return null;
  }

  await rateLimit();

  const submission = await client.getSubreddit(subreddit).submitSelfpost({
    title,
    text: body,
  });

  const url = `https://reddit.com${submission.permalink}`;
  console.log(`Posted to r/${subreddit}: ${url}`);

  appendLog({
    platform: 'reddit',
    type: 'self-post',
    subreddit,
    title,
    url,
    id: submission.id,
    postedAt: new Date().toISOString(),
  });

  return submission;
}

async function postComment(client, url, body, dryRun) {
  if (dryRun) {
    console.log('[DRY RUN] Would comment on:');
    console.log(`  URL: ${url}`);
    console.log(`  Body: "${body.slice(0, 100)}${body.length > 100 ? '...' : ''}"`);
    return null;
  }

  await rateLimit();

  // Extract submission ID from URL
  const idMatch = url.match(/comments\/([a-z0-9]+)/i);
  if (!idMatch) {
    throw new Error(`Cannot extract submission ID from URL: ${url}`);
  }

  const submission = client.getSubmission(idMatch[1]);
  const comment = await submission.reply(body);

  const commentUrl = `https://reddit.com${comment.permalink}`;
  console.log(`Posted comment: ${commentUrl}`);

  appendLog({
    platform: 'reddit',
    type: 'comment',
    parentUrl: url,
    url: commentUrl,
    id: comment.id,
    postedAt: new Date().toISOString(),
  });

  return comment;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const contentFile = args.find(a => !a.startsWith('--'));

  if (!contentFile) {
    console.error('Usage: node reddit.js <content-file> [--dry-run]');
    process.exit(1);
  }

  if (!fs.existsSync(contentFile)) {
    console.error(`Content file not found: ${contentFile}`);
    process.exit(1);
  }

  const blocks = parseContentFile(contentFile);
  if (blocks.length === 0) {
    console.log('No content blocks found in file.');
    return;
  }

  console.log(`Found ${blocks.length} content block(s) in ${path.basename(contentFile)}`);
  if (dryRun) console.log('--- DRY RUN MODE ---\n');

  const client = dryRun ? null : getClient();

  for (const block of blocks) {
    try {
      switch (block.type) {
        case 'self-post':
          await postSelfPost(client, block.subreddit, block.title, block.body, dryRun);
          break;
        case 'comment':
          await postComment(client, block.url, block.body, dryRun);
          break;
      }
    } catch (err) {
      console.error(`Error posting ${block.type}: ${err.message}`);
    }
    console.log('');
  }

  console.log('Reddit posting complete.');
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
