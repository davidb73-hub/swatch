---
name: workflows
description: Standalone YAML workflow system — YAML format, step types, prebuilt step library, triggers, schedules, template references, and CLI commands. Adds comprehensive knowledge of the workflow system for authoring and running automated execution cycles.
tools: Bash, Read, Write, Edit, Glob, Grep
---

# Standalone Workflows

Standalone workflows are YAML-based automation definitions that run through the process engine without requiring an active shape. They are always available, a la carte, and composable via prebuilt step libraries.

## CLI Commands

| Command | Purpose |
|---------|---------|
| `shape workflow list` | List workflows from `.meridian/workflows/` and `~/.meridian/workflows/` |
| `shape workflow inspect <name>` | Show steps, inputs, routes, trigger, schedule |
| `shape workflow run <name> --brief "..."` | Queue a workflow for execution |
| `shape workflow run <name> --brief-file ./brief.md` | Run with brief from a file |
| `shape workflow run <name> --brief "..." --context "..."` | Run with additional context |
| `shape workflow run <name> --brief "..." --input key=value` | Named input values |
| `shape workflow run <name> --brief "..." --worksite <name>` | Run in a named worksite |
| `shape workflow run <name> --brief "..." --worksite auto` | Run in auto-named worksite |
| `shape workflow run <name> --brief "..." --worksite-base <branch>` | Base branch for worksite |
| `shape workflow run <name> --brief "..." --workspace <id>` | Workspace ID for scoping |
| `shape workflow run <name> --brief "..." --initiator <id>` | Notification target for completion |
| `shape workflow status` | Show queue status (pending, active, history) |
| `shape workflow history --limit N --status <status>` | List recent executions from DB |
| `shape workflow output <id>` | Show output summary (accepts execution ID or queue ID) |
| `shape workflow output <id> --full` | Show raw output (no summary truncation) |
| `shape workflow output <id> <step-name>` | Show full output for a specific step |
| `shape workflow peek <queue-id>` | Point-in-time snapshot of running execution |
| `shape workflow cancel <queue-id>` | Cancel a running or pending workflow |
| `shape workflow pause <queue-id>` | Pause execution at the next step boundary |
| `shape workflow resume <queue-id>` | Resume a paused workflow |

`list` and `inspect` work without the server (CLI-local). `run` and `status` require the Meridian server.

### Output Summary Mode

By default, `shape workflow output` displays a **summary view** — diagnostic counts, pass/fail tallies, and truncated output designed for quick assessment.

Use `--full` to see the **raw output** — complete stdout/stderr, full diagnostic lists, and untruncated AI responses. Useful when debugging failures or inspecting specific step details.

The `output` command accepts both execution IDs and queue IDs (8+ character prefixes supported for both).

### Execution Control

```bash
# Snapshot current state of a running workflow
shape workflow peek abc12345

# Cancel a running or pending workflow
shape workflow cancel abc12345

# Pause at the next step boundary (current step completes)
shape workflow pause abc12345

# Resume a paused workflow
shape workflow resume abc12345
```

## YAML Format

Workflow files: `.meridian/workflows/*.yaml` (project) or `~/.meridian/workflows/*.yaml` (user). Project takes precedence.

```yaml
name: build-and-review
description: Full build, check, fix, review cycle

input:
  brief:
    type: string
    required: true
    description: What to implement
  context:
    type: string
    description: Additional context

trigger: "Task status changes to done"
schedule: "0 2 * * *"
default_inputs:
  brief: Run build verification
worksite: feature-build      # Auto-provision a worksite for isolated execution

steps:
  - name: Check Build
    use: cargo-check
    routes:
      success: Run Tests
      failure: Fix Errors

  - name: Run Tests
    use: cargo-test
    routes:
      success: Review
      failure: Fix Errors

  - name: Fix Errors
    kind: action
    target: function
    profile: developer
    prompt: |
      Fix these errors:
      Build: {Check Build.diagnostics}
      Tests: {Run Tests.failures}
    routes:
      success: Check Build
    escalation:
      success[5]: Review

  - name: Review
    kind: action
    target: function
    model: opus
    profile: code-reviewer
    prompt: Review the implementation for {input.brief}
    routes:
      success: Done

  - name: Done
    kind: end
```

## Step Types

| Kind | Description | Key Fields |
|------|-------------|------------|
| `execute` | Run shell command, parse output | `command`, `parser`, `pattern`, `env`, `extract` |
| `action` | Claude Runner function or member DM | `target` (function/member:Name), `profile`, `model`, `prompt`, `output_schema` |
| `evaluate` | Assess and route | `mode` (check/decide/match/authority), `prompt`/`criteria`/`match` |
| `end` | Workflow terminates | (none) |

Task steps are not available in workflows (they require shape records).

### Common Fields (all step types)

- `for_each` — iterate over an array from a prior step
- `parallel: true` — run for_each iterations concurrently
- `depends_on_field` / `id_field` — DAG dependency resolution for parallel for_each
- `select` — scoped data context (alias to step output reference)

### Key Step Fields

- `extract` (execute) — list of fields to promote from parsed output to top-level (e.g., `- error_count`, `- diagnostics[].file`)
- `output_schema` (action) — JSON Schema string for structured output. Claude returns data matching this schema. Fields are promoted to top-level in step output.
- `env` (execute) — environment variables as key-value map

## Prebuilt Step Library

Import with `use:` keyword — routes are per-workflow, step definition from library:

| Name | Command | Parser |
|------|---------|--------|
| `cargo-check` | `cargo check --workspace --message-format=json -q` | rust-diagnostics |
| `cargo-test` | `cargo test --workspace` | rust-test-results |
| `cargo-clippy` | `cargo clippy --workspace --message-format=json -q -- -D warnings` | rust-diagnostics |
| `cargo-nextest` | `cargo nextest run --workspace --message-format libtest-json-plus` | rust-test-results |
| `biome-check` | `biome check --reporter=json` | biome |
| `biome-fix` | `biome check --write --reporter=json` | biome |
| `tsc-check` | `tsc --noEmit --pretty false` | tsc (custom parser) |

Custom steps: `.meridian/workflow-steps/*.yaml` (project) or `~/.meridian/workflow-steps/*.yaml` (user). Precedence: builtins < user < project.

Execute steps support an `env` field for environment variables:

```yaml
- name: Run Nextest
  kind: execute
  command: cargo nextest run --workspace --message-format libtest-json-plus
  parser: rust-test-results
  env:
    NEXTEST_EXPERIMENTAL_LIBTEST_JSON: "1"
```

## Template References

- `{input.brief}` — workflow input values
- `{input.context}` — additional context input
- `{Step Name.field}` — prior step output (e.g., `{Check Build.error_count}`, `{Implement.files_changed}`)

## Triggers and Schedules

- **trigger**: Same syntax as shape process triggers — `Task status changes to done`, `Task assigned to Developer`, `Design Brief completed`, `Manual`
- **schedule**: 5-field cron (`0 2 * * *`) or aliases (`@hourly`, `@daily`, `@weekly`, `@monthly`, `@yearly`)
- **default_inputs**: Flat map of values injected as `input.*` for scheduled/triggered execution. Runtime inputs merge on top (take precedence).

## Worksite Integration

Workflows can execute in isolated worksites. Add `worksite:` at the top level:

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

When `worksite:` is set:
- A worksite is **auto-provisioned** before execution starts
- All Execute and Action steps run in the worksite directory
- On **success**: the worksite is auto-completed (changes captured)
- On **failure**: the worksite remains provisioned for inspection

CLI flags for worksite execution:
- `--worksite <name>` — use a named worksite (overrides YAML `worksite:` field)
- `--worksite auto` — auto-generate a worksite name
- `--worksite-base <branch>` — base branch for worksite provisioning (default: current branch)

## Pre-Land Gates

Before landing composed worksite changes, gates can verify the code:

| Gate | Command |
|------|---------|
| `cargo-check` | `cargo check --workspace` |
| `cargo-test` | `cargo test --workspace` |
| `cargo-clippy` | `cargo clippy --workspace -- -D warnings` |
| `biome-check` | `biome check .` |

Gates must be read-only (no file mutations). They can be run standalone (`POST /api/worksites/gates`) or as part of a land request. Only known gate names are accepted — arbitrary commands are rejected. Each gate has a 5-minute timeout.

## Escalation Routes

Override standard routes after N visits to prevent infinite loops:

```yaml
escalation:
  success[5]: Review    # After 5 fix attempts, skip to review
  needs-work[3]: Done   # After 3 review rounds, complete anyway
```

## Parsers

### Built-in Parsers

| Parser | Use Case | Key Output Fields |
|--------|----------|-------------------|
| `exit-code` | Any command | `exit_code`, `success` |
| `json` | JSON-outputting tools | Parsed JSON object |
| `rust-diagnostics` | `cargo check --message-format=json` | `error_count`, `warning_count`, `diagnostics[]` |
| `rust-test-results` | `cargo test` | `passed`, `failed`, `ignored`, `failures[]` |
| `biome` | `biome check --reporter=json` | `error_count`, `warning_count`, `diagnostics[]` |
| `lines` | Line-based output | `lines[]`, `line_count` |
| `regex` | Custom pattern | Named capture groups become fields |

Custom regex: `parser: regex` with `pattern: (?P<coverage>\d+\.\d+)%`.

Note: `rust-diagnostics` reports `success` based on `error_count == 0`, not exit code. Warnings with `-D warnings` (exit code 101) are reported as success if there are zero actual errors.

### Custom Parser Definitions

User-defined parsers in `.meridian/parsers/*.yaml` (project) or `~/.meridian/parsers/*.yaml` (user). Four formats:

- **json** — Single JSON object output. Schema validation, return expressions.
- **ndjson** — Line-delimited JSON (cargo, nextest). Discriminator field, per-type schemas, filter/exclude.
- **text** — Regex patterns with named captures. Multiple patterns per parser.
- **ai** — Claude Runner powered parsing for complex/unpredictable output.

All formats share a `return` field for data extraction:

```yaml
name: my-parser
format: text
patterns:
  error: '^ERROR: (?P<message>.+) at (?P<file>.+):(?P<line>\d+)$'
return:
  errors: error
  error_count: count(error)
```

Return expressions: `field.path`, `type_name`, `type_name where field == value`, `count(expr)`, `sum(expr.field)`, `first(expr)`.

See `resources/capabilities/shape-authoring.md` (Custom Parser Definitions section) for full format documentation.

## File Locations

```
.meridian/
  workflows/            # Project-level workflow definitions
  workflow-steps/       # Project-level prebuilt steps
  parsers/              # Project-level custom parser definitions
~/.meridian/
  workflows/            # User-level workflow definitions
  workflow-steps/       # User-level prebuilt steps
  parsers/              # User-level custom parser definitions
```

## Server API

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/workflows` | GET | List available workflows |
| `/api/workflows/:name` | GET | Inspect a workflow |
| `/api/workflows/run` | POST | Queue a workflow (body: `{ name, inputs, workspace_id }`) |

Always use the CLI (`shape workflow`) rather than HTTP requests directly.
