#!/usr/bin/env node
/**
 * Stage, commit, and push the latest workspace changes to GitHub.
 *
 * Usage:
 *   npm run push
 *   npm run push -- "feat: add scroll animations"
 *   node scripts/push-to-github.mjs -m "chore: update styles" --skip-checks
 *   node scripts/push-to-github.mjs --dry-run
 */

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const BLOCKED_SECRET_PATTERNS = [
  /(^|\/)\.env(\..+)?$/i,
  /\.(pem|key|p12|pfx)$/i,
  /(^|\/)(id_rsa|id_ed25519|credentials\.json)$/i,
];

function printHelp() {
  console.log(`Usage: node scripts/push-to-github.mjs [options] [commit-message]

Options:
  -m, --message <msg>   Custom git commit message (default: auto-generated summary)
  -r, --remote <name>   Git remote name (default: origin)
  -b, --branch <name>   Target branch name (default: current checked-out branch)
  --skip-checks         Skip pre-push npm run typecheck & npm run lint
  --dry-run             Preview git status, commit message, and push target without modifying git
  -h, --help            Show this help message`);
}

function parseArgs(argv) {
  const options = {
    message: '',
    remote: 'origin',
    branch: '',
    skipChecks: false,
    dryRun: false,
    help: false,
  };
  const positional = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '--skip-checks') {
      options.skipChecks = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '-m' || arg === '--message') {
      options.message = argv[i + 1] ?? '';
      i += 1;
    } else if (arg === '-r' || arg === '--remote') {
      options.remote = argv[i + 1] || 'origin';
      i += 1;
    } else if (arg === '-b' || arg === '--branch') {
      options.branch = argv[i + 1] || '';
      i += 1;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (!options.message && positional.length > 0) {
    options.message = positional.join(' ');
  }

  return options;
}

function runGit(args, cwd, { capture = true } = {}) {
  if (capture) {
    return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  }
  const result = spawnSync('git', args, { cwd, stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error(`git ${args.join(' ')} exited with status ${result.status ?? 1}`);
  }
  return '';
}

function runNpmScript(scriptName, cwd) {
  const result =
    process.platform === 'win32'
      ? spawnSync('cmd.exe', ['/d', '/s', '/c', `npm run ${scriptName}`], {
          cwd,
          stdio: 'inherit',
        })
      : spawnSync('npm', ['run', scriptName], { cwd, stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error(`Pre-push check "npm run ${scriptName}" failed. Fix issues or pass --skip-checks.`);
  }
}

function assertCleanMergeState(repoRoot) {
  const gitDir = runGit(['rev-parse', '--git-dir'], repoRoot);
  const resolvedGitDir = path.isAbsolute(gitDir) ? gitDir : path.join(repoRoot, gitDir);
  const inProgressFiles = ['MERGE_HEAD', 'REBASE_HEAD', 'CHERRY_PICK_HEAD'];
  for (const marker of inProgressFiles) {
    if (fs.existsSync(path.join(resolvedGitDir, marker))) {
      throw new Error(`Git operation in progress (${marker}). Resolve it before pushing.`);
    }
  }
}

function findBlockedFiles(filePaths) {
  return filePaths.filter((filePath) => {
    const normalized = filePath.replace(/\\/g, '/');
    return BLOCKED_SECRET_PATTERNS.some((pattern) => pattern.test(normalized));
  });
}

function buildCommitMessage(customMessage, changedFiles) {
  if (customMessage.trim()) {
    return customMessage.trim();
  }
  const stamp = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const count = changedFiles.length;
  const preview = changedFiles
    .slice(0, 3)
    .map((entry) => path.posix.basename(entry.replace(/\\/g, '/')))
    .join(', ');
  const suffix = count > 3 ? `, +${count - 3} more` : '';
  return `chore: update ${count} file${count === 1 ? '' : 's'} (${preview}${suffix}) [${stamp}]`;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const repoRoot = runGit(['rev-parse', '--show-toplevel'], process.cwd());
  assertCleanMergeState(repoRoot);

  const remoteUrl = runGit(['remote', 'get-url', options.remote], repoRoot);
  const branch =
    options.branch || runGit(['symbolic-ref', '--short', 'HEAD'], repoRoot);
  if (!branch) {
    throw new Error('Detached HEAD detected. Checkout a branch or pass --branch <name>.');
  }

  console.log(`Repository: ${repoRoot}`);
  console.log(`Target:     ${options.remote} (${remoteUrl}) -> ${branch}`);

  if (!options.skipChecks) {
    console.log('\nRunning pre-push checks (typecheck, lint)...');
    runNpmScript('typecheck', repoRoot);
    runNpmScript('lint', repoRoot);
  }

  const statusOutput = runGit(['status', '--porcelain=v1', '-uall'], repoRoot);
  const dirtyEntries = statusOutput ? statusOutput.split(/\r?\n/).filter(Boolean) : [];
  const changedPaths = dirtyEntries.map((line) => line.slice(3).replace(/^.* -> /, '').trim());

  const blocked = findBlockedFiles(changedPaths);
  if (blocked.length > 0) {
    throw new Error(
      `Refusing to stage sensitive files:\n  - ${blocked.join('\n  - ')}`
    );
  }

  if (options.dryRun) {
    console.log('\n[dry-run] No changes were staged, committed, or pushed.');
    if (changedPaths.length > 0) {
      const msg = buildCommitMessage(options.message, changedPaths);
      console.log(`[dry-run] Would stage ${changedPaths.length} change(s) and commit: "${msg}"`);
    } else {
      console.log('[dry-run] Working tree is clean.');
    }
    console.log(`[dry-run] Would push branch "${branch}" to "${options.remote}".`);
    return;
  }

  if (changedPaths.length > 0) {
    const commitMsg = buildCommitMessage(options.message, changedPaths);
    console.log(`\nStaging ${changedPaths.length} changed path(s)...`);
    runGit(['add', '-A'], repoRoot, { capture: false });

    const stagedAfterAdd = runGit(['diff', '--cached', '--name-only'], repoRoot);
    if (stagedAfterAdd) {
      console.log(`Committing: "${commitMsg}"`);
      runGit(['commit', '-m', commitMsg], repoRoot, { capture: false });
    }
  } else {
    console.log('\nWorking tree clean; checking for unpushed local commits...');
  }

  let remoteExists = false;
  try {
    const lsRemote = runGit(['ls-remote', '--heads', options.remote, branch], repoRoot);
    remoteExists = Boolean(lsRemote);
  } catch {
    remoteExists = false;
  }

  if (remoteExists) {
    runGit(['fetch', options.remote, branch], repoRoot, { capture: false });
    const aheadCount = Number(
      runGit(['rev-list', '--count', `${options.remote}/${branch}..HEAD`], repoRoot)
    );
    const behindCount = Number(
      runGit(['rev-list', '--count', `HEAD..${options.remote}/${branch}`], repoRoot)
    );

    if (aheadCount === 0 && behindCount === 0) {
      console.log(`\nAlready up to date with ${options.remote}/${branch}. Nothing to push.`);
      return;
    }

    if (behindCount > 0) {
      console.log(`\nBranch is behind ${options.remote}/${branch} by ${behindCount} commit(s); rebasing...`);
      runGit(['pull', '--rebase', options.remote, branch], repoRoot, { capture: false });
    }
  }

  console.log(`\nPushing "${branch}" to "${options.remote}"...`);
  runGit(['push', '-u', options.remote, branch], repoRoot, { capture: false });
  console.log('\nDone! Latest changes pushed to GitHub.');
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`\nPush aborted: ${message}`);
  process.exit(1);
}
