# Task Plan: Make recovered Claude Code runnable locally

## Goal
Make the sourcemap-recovered `claude-code-2.1.88` workspace launch locally from this directory with a documented, repeatable command.

## Current Phase
Phase 5

## Phases
### Phase 1: Requirements & Discovery
- [x] Understand user intent
- [x] Identify constraints and requirements
- [x] Document findings in findings.md
- **Status:** complete

### Phase 2: Planning & Structure
- [x] Define minimal runnable approach
- [x] Identify missing runtime metadata/config
- [x] Document decisions with rationale
- **Status:** complete

### Phase 3: Implementation
- [x] Add local startup files/scripts
- [x] Patch any path/config issues needed for local launch
- [x] Keep changes minimal and reversible
- **Status:** complete

### Phase 4: Testing & Verification
- [x] Run local startup command from this workspace
- [x] Verify version/help or equivalent startup path
- [x] Fix any blocking runtime issues found
- **Status:** complete

### Phase 5: Delivery
- [x] Summarize runnable command and limitations
- [x] Note modified files
- [x] Hand off with verification status
- **Status:** complete

## Key Questions
1. What is the smallest change set that makes this recovered workspace runnable?
2. Should the local runnable path execute recovered sources directly, or reuse the installed bundled `cli.js` as a fallback?

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Use file-based planning for this task | The work is multi-step and likely to exceed a short context window |
| Make the workspace runnable via a local launcher around the installed `cli.js` | This is the smallest reliable path because the recovered tree is missing the original build pipeline, package manifests, and macro injection |

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| `node src/entrypoints/cli.tsx --version` failed on `.tsx` | 1 | Confirmed raw Node cannot execute the recovered entrypoint directly |
| `bun src/entrypoints/cli.tsx --version` failed on `MACRO` | 1 | Confirms build-time macro injection is missing in the recovered tree |
| `bun src/main.tsx --version` failed on `chalk` resolution | 1 | Confirms package metadata/module resolution is incomplete for direct execution |
| `npm start -- --version` initially returned only the npm script banner before process completion | 1 | Polled until process exit and confirmed the command succeeded |

## Notes
- Prefer the minimum viable runtime path first, then expand only if necessary.
- Avoid rebuilding the original private build pipeline unless startup depends on it.
- The current completion criterion is a repeatable local launcher command from this workspace.
