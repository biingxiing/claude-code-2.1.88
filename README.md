# Claude Code 2.1.88 Sourcemap Recovery

This directory was reconstructed from the installed npm package sourcemap:

- map: `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js.map`
- recovered files: `4756`
- src files: `1902`
- vendor files: `4`
- node_modules files: `2850`

Notes:

- This is a sourcemap-based recovery, not a full original repository export.
- Files that were not bundled into `cli.js` will not appear here.
- Directory structure is recreated from the sourcemap `sources` entries.

Key recovered entrypoints:

- `src/entrypoints/cli.tsx`
- `src/main.tsx`
- `src/entrypoints/mcp.ts`

## Local Run

This recovery directory does not include the original build pipeline, package manifests,
or build-time macro injection required to execute the recovered TypeScript sources
directly.

To make the workspace runnable anyway, this directory now includes a local launcher
that delegates to the matching installed Claude Code bundle already present on the
machine.

Commands:

- `node ./bin/claude-recovered.mjs --version`
- `npm start -- --version`
- `npm start -- --help`

Resolution order for the installed bundle:

1. `CLAUDE_CODE_INSTALLED_CLI`
2. `CLAUDE_CODE_INSTALLED_DIR/cli.js`
3. `which claude`
4. `npm root -g` + `@anthropic-ai/claude-code/cli.js`
5. `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js`
6. `/opt/homebrew/lib/node_modules/@anthropic-ai/claude-code/cli.js`

This gives you a repeatable way to launch Claude Code from the recovered workspace,
but it does not yet rebuild the recovered `src/` tree into a new runnable bundle.
