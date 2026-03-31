#!/usr/bin/env node

import { existsSync, readlinkSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const workspaceRoot = resolve(here, '..');

function unique(values) {
  return [...new Set(values)];
}

function resolveClaudeCliCandidates() {
  const candidates = [];
  const envCli = process.env.CLAUDE_CODE_INSTALLED_CLI;
  const envDir = process.env.CLAUDE_CODE_INSTALLED_DIR;

  if (envCli) {
    candidates.push(envCli);
  }
  if (envDir) {
    candidates.push(join(envDir, 'cli.js'));
  }

  const whichClaude = spawnSync('which', ['claude'], {
    encoding: 'utf8'
  });
  if (whichClaude.status === 0) {
    const claudeBin = whichClaude.stdout.trim();
    if (claudeBin) {
      candidates.push(claudeBin);
      try {
        const linkTarget = readlinkSync(claudeBin);
        candidates.push(
          isAbsolute(linkTarget)
            ? linkTarget
            : resolve(dirname(claudeBin), linkTarget)
        );
      } catch {
        // Not a symlink; keep the direct path candidate only.
      }
    }
  }

  const npmRoot = spawnSync('npm', ['root', '-g'], {
    encoding: 'utf8'
  });
  if (npmRoot.status === 0) {
    const root = npmRoot.stdout.trim();
    if (root) {
      candidates.push(join(root, '@anthropic-ai/claude-code', 'cli.js'));
    }
  }

  candidates.push('/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js');
  candidates.push('/opt/homebrew/lib/node_modules/@anthropic-ai/claude-code/cli.js');

  return unique(candidates.map(candidate => resolve(candidate))).filter(candidate =>
    existsSync(candidate)
  );
}

const cliPath = resolveClaudeCliCandidates()[0];

if (!cliPath) {
  console.error('Could not find an installed Claude Code CLI bundle.');
  console.error('Checked:');
  console.error('- $CLAUDE_CODE_INSTALLED_CLI');
  console.error('- $CLAUDE_CODE_INSTALLED_DIR/cli.js');
  console.error('- `which claude`');
  console.error('- `npm root -g` + @anthropic-ai/claude-code/cli.js');
  console.error('- /usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js');
  console.error('- /opt/homebrew/lib/node_modules/@anthropic-ai/claude-code/cli.js');
  process.exit(1);
}

process.env.CLAUDE_CODE_RECOVERED_ROOT ??= workspaceRoot;
process.argv[1] = cliPath;

await import(pathToFileURL(cliPath).href);
