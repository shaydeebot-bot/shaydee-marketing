/**
 * LinkedIn Playwright Poster
 *
 * Uses Playwright to automate LinkedIn posting via the browser.
 * Persistent browser context means you only need to log in once.
 *
 * Content file format (markdown):
 *   ## post
 *   This is the text of my LinkedIn post.
 *   It can be multiple lines.
 *
 *   ## post
 *   Another separate post.
 *
 * Usage:
 *   node linkedin.js <content-file> [--dry-run]
 *
 * First run: the browser will open and you can log in manually.
 * Subsequent runs: the saved session is reused automatically.
 */

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const LOG_FILE = path.join(__dirname, 'posting-log.json');
const BROWSER_STATE_DIR = path.join(__dirname, '.linkedin-browser-state');
const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');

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

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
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

    if (typeLine === 'post') {
      const text = lines.join('\n').trim();
      if (text) {
        blocks.push({ type: 'post', text });
      }
    }
  }

  return blocks;
}

// ---------------------------------------------------------------------------
// Posting
// ---------------------------------------------------------------------------

async function postToLinkedIn(text, dryRun, postIndex) {
  ensureDir(BROWSER_STATE_DIR);
  ensureDir(SCREENSHOTS_DIR);

  const context = await chromium.launchPersistentContext(BROWSER_STATE_DIR, {
    headless: false,
    viewport: { width: 1280, height: 900 },
    args: ['--disable-blink-features=AutomationControlled'],
  });

  const page = context.pages()[0] || await context.newPage();

  try {
    // Navigate to LinkedIn feed
    console.log('  Navigating to LinkedIn...');
    await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);

    // Check if we need to log in
    const currentUrl = page.url();
    if (currentUrl.includes('/login') || currentUrl.includes('/checkpoint') || currentUrl.includes('authwall')) {
      console.log('  Not logged in. Please log in manually in the browser window...');
      console.log('  (Waiting up to 120 seconds for login)');
      await page.waitForURL('**/feed/**', { timeout: 120000 });
      console.log('  Login detected. Continuing...');
      await page.waitForTimeout(2000);
    }

    // Click "Start a post" button
    console.log('  Opening post composer...');
    const startPostButton = page.locator('button:has-text("Start a post"), button.share-box-feed-entry__trigger');
    await startPostButton.first().click();
    await page.waitForTimeout(2000);

    // Type in the post editor
    console.log('  Typing post content...');
    const editor = page.locator('[role="textbox"][contenteditable="true"], .ql-editor[contenteditable="true"]');
    await editor.first().click();
    await page.waitForTimeout(500);

    // Type the content line by line to handle newlines properly
    const lines = text.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (i > 0) {
        await page.keyboard.press('Enter');
      }
      if (lines[i].trim()) {
        await page.keyboard.type(lines[i], { delay: 10 });
      }
    }

    await page.waitForTimeout(1000);

    // Take a screenshot as proof
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotPath = path.join(SCREENSHOTS_DIR, `linkedin-post-${postIndex}-${timestamp}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: false });
    console.log(`  Screenshot saved: ${screenshotPath}`);

    if (dryRun) {
      console.log('[DRY RUN] Post composed but NOT submitted. Close the browser when ready.');
      // Wait a moment so the user can inspect, then close
      await page.waitForTimeout(5000);
    } else {
      // Click the Post button
      console.log('  Clicking Post...');
      const postButton = page.locator('button:has-text("Post"):not(:has-text("Repost"))');
      await postButton.last().click();
      await page.waitForTimeout(3000);

      console.log('  Post published to LinkedIn.');

      appendLog({
        platform: 'linkedin',
        type: 'post',
        text: text.slice(0, 140),
        screenshot: screenshotPath,
        postedAt: new Date().toISOString(),
      });
    }
  } catch (err) {
    // Take an error screenshot
    const errScreenshot = path.join(SCREENSHOTS_DIR, `linkedin-error-${postIndex}-${Date.now()}.png`);
    await page.screenshot({ path: errScreenshot }).catch(() => {});
    throw err;
  } finally {
    await context.close();
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const contentFile = args.find(a => !a.startsWith('--'));

  if (!contentFile) {
    console.error('Usage: node linkedin.js <content-file> [--dry-run]');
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

  console.log(`Found ${blocks.length} post(s) in ${path.basename(contentFile)}`);
  if (dryRun) console.log('--- DRY RUN MODE ---\n');

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    console.log(`\nPosting ${i + 1}/${blocks.length}...`);
    try {
      await postToLinkedIn(block.text, dryRun, i + 1);
    } catch (err) {
      console.error(`Error posting to LinkedIn: ${err.message}`);
    }
  }

  console.log('\nLinkedIn posting complete.');
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
