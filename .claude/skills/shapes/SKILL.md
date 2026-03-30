---
name: shapes
description: Shape-driven methodology system for structured workflows. Use when working with shapes, filling document templates, completing documents, advancing tiers, checking shape status, or operating within an active shape. Triggered by terms like shape, tier, document template, complete document, shape status, activate shape, methodology, brief, spec, or implementation plan.
---

# Shapes — Structured Methodology

Shapes are methodology definitions that drive tiered document workflows, record extraction, and process execution. When a shape is active, it defines the primitives (Work, Context, Role, Process, Condition), relationships, and lifecycle for the current project.

**Your session ID:** `${CLAUDE_SESSION_ID}` — use with `--as` in CLI commands that require identity.

---

## Quick Status Check

Always start by understanding the current shape state:

```bash
# What shape is active? What tier? Which documents are pending vs complete?
shape status

# Compact record summary
shape log --oneline
```

If no shape is active, you need to activate one first:
```bash
shape list                    # See available shapes
shape activate <name>         # Activate a shape (generates tier-0 templates)
```

---

## Core Workflow

### 1. Check pending documents

```bash
shape status
```

Shows: active shape name, current tier, pending documents, completed documents, record count.

### 2. Read the template

Open the pending document in `.meridian/active/documents/`:

```bash
cat .meridian/active/documents/<filename>.md
```

Note the `<!-- Instructions: -->` comment block — these are directives from the shape definition. Note the entry format: `## PREFIX-N: [Title]` with metadata fields `- **Field:** [value]` and content sections `### Section Name`.

### 3. Fill the document

Replace ALL placeholders with substantive content. Critical rules:

- **Entry IDs**: `PREFIX-N` format — uppercase prefix, dash, number (e.g., `BRIEF-1`, `SPEC-2`, `TASK-12`)
- **Status values**: Must match the shape's enum exactly (e.g., `draft`, not `Draft`)
- **Required fields**: All required metadata must be populated
- **No placeholders**: Replace `[Title]`, `[value]`, and all `[bracketed text]` with real content
- **Separators**: `---` horizontal rule between entries

### 4. Complete the document

```bash
shape complete <filename>.md
```

Extracts records into `data.jsonl`, updates the manifest, and generates next-tier templates if all documents in the current tier are done.

### 5. Verify and continue

```bash
shape status    # Confirm tier advanced, see new pending documents
shape log       # Check extracted records
```

---

## CLI Reference

| Command | Purpose |
|---------|---------|
| `shape status` | Active shape state, tier, pending documents |
| `shape complete <file>` | Complete document, extract records, maybe advance tier |
| `shape list` | Available shapes (project + user level) |
| `shape activate <name>` | Activate a shape |
| `shape pause` | Pause without archiving (can resume later) |
| `shape log` | Show extracted records |
| `shape log --oneline` | Compact record summary |
| `shape inspect [name]` | Show tier graph, document plan, warnings |
| `shape validate <name>` | Check shape definition for errors |
| `shape init <name>` | Scaffold a new shape definition |

All commands accept `--json` for machine-readable output and `--project <path>` to override project root.

---

## Shape Teams

Shapes define Role primitives (e.g. Architect, Developer, Reviewer). Each role can specify a configuration table with Profile, Capabilities, and Agents columns. Use `shape team` to link a unit and assign members to these roles. Requires a running Meridian server.

```bash
# Link a unit to the active shape (creates one if needed)
shape team link --create "My Team"     # Create new unit and link
shape team link --unit <id>            # Link existing unit

# View roles and assigned members
shape team view

# Assign members to shape roles
shape team assign "Member Name" --role Architect
shape team assign "Member Name" --role Developer

# Remove a role assignment (keeps member in unit)
shape team unassign "Member Name"

# Unlink the unit from the shape
shape team unlink
```

Members can be human or AI. When a role is assigned to a member:
- Their **profile** is set from the role's config table (e.g. Architect → `architect` profile)
- Their **capabilities** are loaded (e.g. `shapesmith`, `team-lead`)
- Their **sub-agents** are made available via `--agents` (e.g. `debugger`, `test-writer`)
- The role's **instructions** lead their system prompt, with the profile body following

This means the team member's session is automatically configured for their role when they start working.

---

## Task Files

When work primitives have `task_tool: true` in their attributes, completing those documents creates Claude Code native task files in `~/.claude/tasks/`. The whole team shares the same task list — when the bridge creates task files, it sets `CLAUDE_CODE_TASK_LIST_ID` on all team members' sessions.

This means:
- The Architect creates an Implementation Plan → Tasks are bootstrapped as documents
- The Developer fills the task documents → On completion, Claude Code task files are created
- All team members (Architect, Developer, Reviewer) can see the shared tasks via the `TaskList` tool
- Tasks sync bidirectionally: shape record status ↔ Claude Code task status

---

## Shape Context

When a shape is active, your session automatically receives shape context — the methodology's primitives, attributes, status flows, relationships, processes, and current record counts. This is injected into your system prompt. You do not need to manually parse the shape definition.

For deeper inspection:

- **Shape definition:** `.meridian/active/shape.md`
- **JSON schemas:** `.meridian/active/schema.json`
- **Records:** `.meridian/active/data.jsonl`
- **Manifest:** `.meridian/active/manifest.json`
- **Documents:** `.meridian/active/documents/`

---

## Tier Cascade

Documents are organized into tiers by dependency:

- **Tier 0**: Root documents (no upstream dependencies)
- **Tier 1**: Documents informed by tier 0
- **Tier 2+**: Documents informed by previous tiers

ALL documents in tier N must be completed before tier N+1 templates appear.

### Children Bootstrapping

When a parent primitive defines `#### Children` in the shape definition, completing its document auto-populates the next-tier child template. Instead of a single blank `## PREFIX-1: [Title]` placeholder, the child template contains one pre-filled entry per subsection in the parent document.

For example, completing an Implementation Plan with subsections "Database Layer", "API Layer", and "Frontend" generates a Task template with three entries — `TASK-1: Database Layer`, `TASK-2: Api Layer`, `TASK-3: Frontend` — each with `parent_id`, `status`, `phase`, and content fields pre-populated from the parent's subsections.

If the parent has no `#### Children` or the completed record has no subsections, the child template falls back to a single blank placeholder entry.

---

## Troubleshooting

**Document won't complete:** Check entry IDs match `PREFIX-N` format, no duplicates, required fields populated, status values match enum, no leftover `[placeholder]` text.

**Tier didn't advance:** Run `shape status` — other documents in the current tier may still be pending. Run `shape inspect` to check whether all primitives at the next tier have Structure sections (Work primitives without Structure won't generate documents, silently blocking advancement).

**Records look wrong:** `shape log --oneline` for quick summary, or `cat .meridian/active/data.jsonl` for raw JSON.

**Shape definition issues:** `shape inspect <name>` shows the full tier graph and flags warnings — missing Structure sections on Work primitives, orphan roles, unconnected gates.
