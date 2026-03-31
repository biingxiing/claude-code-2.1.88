# Findings & Decisions

## Requirements
- User wants this recovered codebase to run locally.
- Prefer a practical working result over a full original-source rebuild.
- The runnable path should be executable from the current workspace.

## Research Findings
- This directory is a sourcemap-based recovery of `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js.map`, not a full original repository.
- Top level currently lacks `package.json`, `tsconfig`, and build scripts.
- The recovered entrypoints use `bun:bundle` and `MACRO.VERSION`, which indicates build-time transforms were present in the original packaging flow.
- The machine already has a working installed CLI at `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js`; `claude --version` returns `2.1.88 (Claude Code)`.
- The recovered `node_modules` tree appears incomplete as a normal package install; directory names exist, but standard package metadata such as nested `package.json` files are absent.
- `which claude` resolves to `/usr/local/bin/claude`, which is a symlink to the installed package's `cli.js`.
- A local wrapper that imports the installed bundle works without additional dependency restoration because the installed CLI is already self-contained.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Start by comparing against the installed npm package | It is the closest runnable reference for reconstructing a local startup path |
| Optimize for a runnable workspace command, not a faithful source rebuild | The recovered tree is missing original build infrastructure and private transforms |
| Resolve the installed CLI via env vars, `which claude`, and global npm roots | This keeps the launcher usable across common local setups without hard-coding a single path |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| Raw Node cannot run `.tsx` entrypoints directly | Switch to Bun or a wrapper-based approach |
| Bun can parse `.tsx` but fails on missing build-time macro/config | Reconstruct or bypass the missing build-time assumptions |
| Recovered third-party sources lack package manifests for normal package resolution | Avoid direct source execution for now and launch the already bundled CLI instead |

## Resources
- `/Users/bill/Documents/code/claude_code_map/recovered/claude-code-2.1.88/README.md`
- `/Users/bill/Documents/code/claude_code_map/recovered/claude-code-2.1.88/RECOVERY_SUMMARY.json`
- `/usr/local/lib/node_modules/@anthropic-ai/claude-code/package.json`
- `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js`
- `/usr/local/lib/node_modules/@anthropic-ai/claude-code/cli.js.map`
- `/usr/local/bin/claude`
- `/Users/bill/Documents/code/claude_code_map/recovered/claude-code-2.1.88/bin/claude-recovered.mjs`

## Visual/Browser Findings
- None.
