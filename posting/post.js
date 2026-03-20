/**
 * Shaydee Marketing — Posting Orchestrator
 *
 * Reads today's social content from pipeline-runs/<date>/social-*.md,
 * parses structured posts, and routes each to the correct platform poster.
 *
 * Usage:
 *   node post.js [--platform twitter|reddit|linkedin|all] [--dry-run] [--date YYYY-MM-DD]
 *
 * If --date is omitted, uses today's date.
 * If --platform is omitted, defaults to "all".
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const PIPELINE_DIR = path.join(__dirname, '..', 'pipeline-runs');

// ---------------------------------------------------------------------------
// Args
// ---------------------------------------------------------------------------

function parseArgs() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');

  let platform = 'all';
  const platformIdx = args.indexOf('--platform');
  if (platformIdx !== -1 && args[platformIdx + 1]) {
    platform = args[platformIdx + 1].toLowerCase();
  }

  let date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const dateIdx = args.indexOf('--date');
  if (dateIdx !== -1 && args[dateIdx + 1]) {
    date = args[dateIdx + 1];
  }

  return { platform, dryRun, date };
}

// ---------------------------------------------------------------------------
// Content discovery
// ---------------------------------------------------------------------------

function findContentFiles(date) {
  const runDir = path.join(PIPELINE_DIR, date);
  if (!fs.existsSync(runDir)) {
    console.error(`No pipeline run found for ${date} at ${runDir}`);
    return [];
  }

  const files = fs.readdirSync(runDir).filter(f => f.startsWith('social-') && f.endsWith('.md'));
  return files.map(f => path.join(runDir, f));
}

/**
 * Determines which platform a social-*.md file targets based on filename.
 *
 * Convention:
 *   social-twitter.md  -> twitter
 *   social-reddit.md   -> reddit
 *   social-linkedin.md -> linkedin
 *   social-all.md      -> all (contains mixed ## sections with platform tags)
 *   social.md          -> all
 */
function platformFromFilename(filePath) {
  const name = path.basename(filePath, '.md').toLowerCase();
  if (name.includes('twitter')) return 'twitter';
  if (name.includes('reddit')) return 'reddit';
  if (name.includes('linkedin')) return 'linkedin';
  return 'all';
}

/**
 * For a "social-all.md" or generic social file, split its content into
 * per-platform temp files. Looks for <!-- platform: twitter --> markers
 * or ## twitter, ## reddit, ## linkedin top-level headings.
 */
function splitByPlatform(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const results = {};

  // Strategy 1: Look for # twitter / # reddit / # linkedin top-level headings
  const platformSections = raw.split(/^# (twitter|reddit|linkedin)\b/im);

  if (platformSections.length > 1) {
    // platformSections = [preamble, 'twitter', twitterContent, 'reddit', redditContent, ...]
    for (let i = 1; i < platformSections.length; i += 2) {
      const plat = platformSections[i].toLowerCase().trim();
      const content = platformSections[i + 1] || '';
      if (content.trim()) {
        results[plat] = content.trim();
      }
    }
  } else {
    // No platform headings found — try to infer from ## block types
    // If it has ## tweet or ## thread -> twitter
    // If it has ## self-post or ## comment -> reddit
    // If it has ## post -> could be linkedin
    if (/^## (tweet|thread|poll)\b/m.test(raw)) {
      results['twitter'] = raw;
    }
    if (/^## (self-post|comment)\b/m.test(raw)) {
      results['reddit'] = raw;
    }
    if (/^## post\b/m.test(raw)) {
      results['linkedin'] = raw;
    }
  }

  return results;
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

function runPoster(script, contentFile, dryRun) {
  const dryFlag = dryRun ? ' --dry-run' : '';
  const cmd = `node "${path.join(__dirname, script)}" "${contentFile}"${dryFlag}`;

  console.log(`> ${cmd}\n`);

  try {
    execSync(cmd, { stdio: 'inherit', cwd: __dirname });
  } catch (err) {
    console.error(`Script ${script} exited with error.\n`);
  }
}

function writeTempFile(platform, content) {
  const tmpDir = path.join(__dirname, '.tmp');
  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true });
  }
  const tmpFile = path.join(tmpDir, `${platform}-${Date.now()}.md`);
  fs.writeFileSync(tmpFile, content);
  return tmpFile;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  const { platform, dryRun, date } = parseArgs();

  console.log('=========================================');
  console.log('  Shaydee Marketing — Auto-Poster');
  console.log('=========================================');
  console.log(`Date:     ${date}`);
  console.log(`Platform: ${platform}`);
  console.log(`Dry run:  ${dryRun}`);
  console.log('');

  const contentFiles = findContentFiles(date);

  if (contentFiles.length === 0) {
    console.log('No social-*.md files found for today. Nothing to post.');
    console.log('');
    console.log('Expected files in: pipeline-runs/' + date + '/');
    console.log('  social-twitter.md, social-reddit.md, social-linkedin.md');
    console.log('  or social.md with platform headings');
    return;
  }

  console.log(`Found ${contentFiles.length} content file(s):\n`);
  contentFiles.forEach(f => console.log(`  - ${path.basename(f)}`));
  console.log('');

  const platformScripts = {
    twitter: 'twitter.js',
    reddit: 'reddit.js',
    linkedin: 'linkedin.js',
  };

  for (const file of contentFiles) {
    const filePlatform = platformFromFilename(file);

    if (filePlatform !== 'all') {
      // File is platform-specific
      if (platform === 'all' || platform === filePlatform) {
        console.log(`--- ${path.basename(file)} -> ${filePlatform} ---`);
        runPoster(platformScripts[filePlatform], file, dryRun);
      }
    } else {
      // Generic file — split by platform
      const byPlatform = splitByPlatform(file);
      for (const [plat, content] of Object.entries(byPlatform)) {
        if (platform === 'all' || platform === plat) {
          console.log(`--- ${path.basename(file)} -> ${plat} ---`);
          const tmpFile = writeTempFile(plat, content);
          runPoster(platformScripts[plat], tmpFile, dryRun);
          // Clean up temp file
          fs.unlinkSync(tmpFile);
        }
      }
    }
  }

  console.log('\n=========================================');
  console.log('  Posting complete.');
  console.log('=========================================');
}

main();
