/**
 * Twitter/X Auto-Poster
 *
 * Reads a structured content file and posts to Twitter/X via the v2 API.
 *
 * Content file format (markdown):
 *   ## tweet
 *   This is a single tweet.
 *
 *   ## thread
 *   First tweet in the thread.
 *   ---
 *   Second tweet in the thread.
 *   ---
 *   Third tweet.
 *
 *   ## poll
 *   What do you think?
 *   - Option A
 *   - Option B
 *   - Option C
 *   duration: 1440
 *
 * Usage:
 *   node twitter.js <content-file> [--dry-run]
 */

const fs = require('fs');
const path = require('path');
const { TwitterApi } = require('twitter-api-v2');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const LOG_FILE = path.join(__dirname, 'posting-log.json');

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

    if (typeLine === 'tweet') {
      blocks.push({ type: 'tweet', text: lines.join('\n').trim() });
    } else if (typeLine === 'thread') {
      const parts = lines.join('\n').split(/^---$/m).map(p => p.trim()).filter(Boolean);
      blocks.push({ type: 'thread', tweets: parts });
    } else if (typeLine === 'poll') {
      const body = lines.join('\n').trim();
      const optionMatches = [...body.matchAll(/^- (.+)$/gm)];
      const durationMatch = body.match(/^duration:\s*(\d+)/m);
      const questionText = body.split('\n').find(l => !l.startsWith('- ') && !l.startsWith('duration:'));
      blocks.push({
        type: 'poll',
        text: questionText ? questionText.trim() : '',
        options: optionMatches.map(m => m[1].trim()),
        durationMinutes: durationMatch ? parseInt(durationMatch[1], 10) : 1440,
      });
    }
  }

  return blocks;
}

// ---------------------------------------------------------------------------
// Posting functions
// ---------------------------------------------------------------------------

function getClient() {
  const { TWITTER_API_KEY, TWITTER_API_SECRET, TWITTER_ACCESS_TOKEN, TWITTER_ACCESS_SECRET } = process.env;
  if (!TWITTER_API_KEY || !TWITTER_API_SECRET || !TWITTER_ACCESS_TOKEN || !TWITTER_ACCESS_SECRET) {
    throw new Error('Missing Twitter API credentials in .env');
  }
  return new TwitterApi({
    appKey: TWITTER_API_KEY,
    appSecret: TWITTER_API_SECRET,
    accessToken: TWITTER_ACCESS_TOKEN,
    accessSecret: TWITTER_ACCESS_SECRET,
  });
}

async function postTweet(client, text, dryRun) {
  if (dryRun) {
    console.log('[DRY RUN] Would post tweet:');
    console.log(`  "${text.slice(0, 120)}${text.length > 120 ? '...' : ''}"`);
    return null;
  }

  const result = await client.v2.tweet(text);
  const tweetId = result.data.id;
  const url = `https://x.com/i/status/${tweetId}`;
  console.log(`Posted tweet: ${url}`);

  appendLog({
    platform: 'twitter',
    type: 'tweet',
    id: tweetId,
    url,
    text: text.slice(0, 140),
    postedAt: new Date().toISOString(),
  });

  return result;
}

async function postThread(client, tweets, dryRun) {
  if (dryRun) {
    console.log('[DRY RUN] Would post thread:');
    tweets.forEach((t, i) => console.log(`  [${i + 1}/${tweets.length}] "${t.slice(0, 100)}..."`));
    return null;
  }

  // Post first tweet
  const first = await client.v2.tweet(tweets[0]);
  let lastId = first.data.id;
  const ids = [lastId];

  // Post replies
  for (let i = 1; i < tweets.length; i++) {
    const reply = await client.v2.reply(tweets[i], lastId);
    lastId = reply.data.id;
    ids.push(lastId);
  }

  const url = `https://x.com/i/status/${ids[0]}`;
  console.log(`Posted thread (${ids.length} tweets): ${url}`);

  appendLog({
    platform: 'twitter',
    type: 'thread',
    ids,
    url,
    tweetCount: ids.length,
    postedAt: new Date().toISOString(),
  });

  return ids;
}

async function postPoll(client, text, options, durationMinutes, dryRun) {
  if (dryRun) {
    console.log('[DRY RUN] Would post poll:');
    console.log(`  Question: "${text}"`);
    options.forEach((o, i) => console.log(`  Option ${i + 1}: ${o}`));
    console.log(`  Duration: ${durationMinutes} minutes`);
    return null;
  }

  const result = await client.v2.tweet(text, {
    poll: { options, duration_minutes: durationMinutes },
  });

  const tweetId = result.data.id;
  const url = `https://x.com/i/status/${tweetId}`;
  console.log(`Posted poll: ${url}`);

  appendLog({
    platform: 'twitter',
    type: 'poll',
    id: tweetId,
    url,
    text: text.slice(0, 140),
    options,
    postedAt: new Date().toISOString(),
  });

  return result;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const contentFile = args.find(a => !a.startsWith('--'));

  if (!contentFile) {
    console.error('Usage: node twitter.js <content-file> [--dry-run]');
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
        case 'tweet':
          await postTweet(client, block.text, dryRun);
          break;
        case 'thread':
          await postThread(client, block.tweets, dryRun);
          break;
        case 'poll':
          await postPoll(client, block.text, block.options, block.durationMinutes, dryRun);
          break;
      }
    } catch (err) {
      console.error(`Error posting ${block.type}: ${err.message}`);
    }
    console.log('');
  }

  console.log('Twitter posting complete.');
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
