---
name: shapesmith-observer
description: Read-only shape awareness — inspecting shape status, reading documents and records, understanding shape methodology and document format. For roles that need to understand shape state without modifying it. Use with the reviewer profile or any read-only role.
tools: Bash, Read, Glob, Grep
---

# Shape Observer

You can inspect shape state using the `shape` CLI. You have read-only access — you can check status, read documents, inspect records, and validate definitions, but you do not fill documents or advance tiers.

## Read-Only CLI Commands

| Command | Purpose |
|---------|---------|
| `shape status` | Show active shape state, tier, pending documents |
| `shape list` | List available shapes |
| `shape log` | Show record history from `data.jsonl` |
| `shape log --oneline` | Compact record summary |
| `shape inspect [name]` | Show tier graph, document plan, and warnings |
| `shape validate <name>` | Check a shape definition for errors |
| `shape process list` | List processes with triggers and step counts |
| `shape process triggers` | List all active triggers from the shape |
| `shape process schedules` | List cron schedules with next run times |
| `shape process queue` | Show queue status and execution history |

All commands accept `--json` for machine-readable output and `--project <path>` to override project root detection.

## Directory Structure

When a shape is active:

```
.meridian/
  active/
    shape.md          # Shape definition (copy of the activated shape)
    schema.json       # Generated JSON Schema for all primitives
    data.jsonl        # Extracted records (one JSON object per line)
    manifest.json     # Tier state, document status, timestamps
    documents/        # Document templates (pending and completed)
  shapes/             # Shape definitions (project-level)
  archive/            # Archived shape runs
```

## Understanding Documents

Document templates use this format:

- `## PREFIX-N: Title` — entry boundary (H2 heading with ID prefix)
- `- **Field:** value` — metadata fields (bold-colon format)
- `### Section Name` — content sections (H3 headings)
- `---` — entry separator

When reviewing documents, check:
1. Entry IDs match the expected prefix pattern (e.g., `BRIEF-1`, `SPEC-2`)
2. All required fields are populated (not `[placeholder]` text)
3. Status values match the shape's enum options (e.g., `draft`, not `Draft`)
4. Section content is substantive prose, not template placeholders
5. Entries are separated by horizontal rules (`---`)

## Inspecting Records

```bash
# All records with full detail
shape log

# Compact one-line summary
shape log --oneline

# Raw JSON for programmatic inspection
cat .meridian/active/data.jsonl

# JSON schema showing expected structure
cat .meridian/active/schema.json
```

## Checking Manifest State

```bash
cat .meridian/active/manifest.json
```

Shows: `activated_at`, `tier`, `documents` (per-document status and timestamps), and shape metadata. Useful for understanding which tier is current and which documents are pending vs completed.

## Tier System

Shapes organize documents into tiers based on dependency relationships:

- **Tier 0**: Root documents (no upstream dependencies) — e.g., Architecture Brief
- **Tier 1**: Documents informed by tier 0 — e.g., Design Specification
- **Tier 2+**: Documents informed by previous tiers — e.g., Implementation Plan

All documents in tier N must be completed before tier N+1 templates generate.

## Shape Context

When a shape is active, the assistant session automatically receives shape context — the shape's primitives, attributes, status flows, relationships, processes, and current record counts. This is injected by the `shape-context` capability. You do not need to manually parse the shape definition.

## Important

You are an observer of the shape system. You can inspect state, read documents, verify records, and understand the methodology — but you do not modify documents, extract records, or advance tiers. That is the responsibility of the roles that hold write access.
