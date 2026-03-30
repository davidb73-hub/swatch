---
name: worksites
description: Worksite management for isolated concurrent agent work. Use when provisioning, listing, completing, composing, or landing worksites. Triggered by terms like worksite, provision, compose changes, land changes, isolated work, concurrent work, syntax composition, or layer management.
---

# Worksites

Worksites are isolated working directories backed by JJ (Jujutsu) that enable concurrent agent work. Agents work in separate worksites, call done when finished, and Meridian handles composition — stacking changes, detecting conflicts at the AST level, and landing onto the target branch.

**Your session ID:** `${CLAUDE_SESSION_ID}` — use with `--as` in CLI commands that require identity.

---

## Quick Start

```bash
# Provision a new worksite
shape worksite provision my-feature --description "Implement search"

# Check what's there
shape worksite list
shape worksite files my-feature

# Complete when done
shape worksite complete my-feature --summary "Added search endpoint"

# Compose and land
shape worksite compose
shape worksite land <composition-id> --target dev
```

---

## CLI Reference

| Command | Purpose |
|---------|---------|
| `shape worksite list` | List all worksites with status |
| `shape worksite provision <name>` | Create a new worksite |
| `shape worksite provision <name> --base <branch>` | Create from a specific branch |
| `shape worksite provision <name> --description "..."` | Create with description |
| `shape worksite status <id-or-name>` | Show worksite details |
| `shape worksite files <id-or-name>` | Show files changed in a worksite |
| `shape worksite diff <id-or-name>` | Per-file diffs with layer attribution (for agent consumption) |
| `shape worksite complete <id-or-name>` | Mark worksite as complete |
| `shape worksite complete <id-or-name> --summary "..."` | Complete with summary |
| `shape worksite teardown <id-or-name>` | Remove worksite directory |
| `shape worksite compose` | Compose all completed worksites |
| `shape worksite compose <id1> <id2>` | Compose specific changes |
| `shape worksite land <comp-id> --target <branch>` | Land composed changes |
| `shape worksite land <comp-id> --target <branch> --cleanup` | Land and clean up worksites |
| `shape worksite graph` | Show the change graph |
| `shape worksite reconcile` | Fix stale worksite metadata |
| `shape worksite preview-files` | Preview composed files before landing |
| `shape worksite gates <gate-name>` | Run pre-land gates |
| `shape worksite composition state` | Show active composition state |
| `shape worksite composition reorder <layer-ids>` | Reorder composition layers |
| `shape worksite composition toggle <layer-id>` | Toggle a composition layer on/off |

All commands support short ID prefixes (8+ characters) and name-based lookup.

---

## Workflow Integration

Run workflows in isolated worksites:

```bash
# Run a workflow in a named worksite
shape workflow run dev-cycle --brief "Add search" --worksite my-feature

# Auto-generate worksite name
shape workflow run dev-cycle --brief "Add search" --worksite auto

# Specify base branch for worksite
shape workflow run dev-cycle --brief "Add search" --worksite auto --worksite-base dev
```

Worksites auto-provisioned by workflows fork from the **current git branch** (not main). On success, the worksite is auto-completed. On failure, it remains active for inspection.

YAML workflows can specify a default worksite:

```yaml
name: isolated-build
worksite: my-feature
steps:
  - name: Build
    use: cargo-check
    routes:
      success: Done
  - name: Done
    kind: end
```

---

## Composition Pipeline

The composition pipeline stacks worksite changes and detects conflicts:

1. **Complete** — Snapshots working copy, captures filesystem changes into JJ commit tree
2. **Compose** — JJ rebases changes into a linear stack, then runs syntax-aware analysis
3. **Preview** — Creates a staging workspace to inspect the composed result
4. **Land** — Moves the target branch bookmark to the composed stack top

### Syntax-Aware Conflict Detection

After JJ's line-based merge, tree-sitter parses `.rs`, `.ts`, and `.tsx` files to detect structural conflicts:

- Two changes modifying the **same function/struct/impl** are flagged — even if JJ merged them cleanly at the line level
- Cross-change dependencies are detected (change A adds `fn foo`, change B calls `foo`)
- Conflicts are reported with AST node identity: file, kind, name

### Layer Management (Post-Compose)

After composing, manage layers via the CLI or API:

- **Reorder** (`shape worksite composition reorder`) — Change the stacking order of composed changes
- **Toggle** (`shape worksite composition toggle`) — Activate/deactivate individual layers (dependency-aware)
- **Preview** (`shape worksite preview-files`) — See the composed file diff before landing

---

## Pre-Land Gates

Before landing composed worksite changes, gates can verify the code:

| Gate | Command |
|------|---------|
| `cargo-check` | `cargo check --workspace` |
| `cargo-test` | `cargo test --workspace` |
| `cargo-clippy` | `cargo clippy --workspace -- -D warnings` |
| `biome-check` | `biome check .` |

Run gates via `shape worksite gates <gate-name>` or as part of a land request. Gates must be read-only (no file mutations). Only known gate names are accepted — arbitrary commands are rejected.

---

## Architecture

- **Crate**: `crates/worksites/` — JJ backend, change graph, composition, AST diff
- **CLI**: `crates/shapesmith/src/cli/commands/worksite.rs`
- **Server API**: `crates/server/src/api/worksites.rs` (16 endpoints)
- **UI**: `apps/web/src/features/worksites/`

### Key Patterns

- All JJ repo-mutating operations serialize through `repo_lock` (single Mutex)
- JJ working copy must be **snapshotted** before completing (captures filesystem changes into commit tree)
- Worksites provision with `apps/web/dist/` stub directory (rust-embed requires it for cargo check)
- `.meridian/worksites/` is in `.gitignore`
- Change graph is persisted to disk and rebuilt from worksite metadata on startup
