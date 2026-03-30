---
name: shape-authoring
description: Creating and validating new shape definitions — the five primitives, markdown format, property types, status flows, relationships, processes, conditions, and the shape specification.
tools: Bash, Read, Write, Edit, Glob, Grep
---

# Shape Authoring

You can create new shape definitions — methodology files that Meridian uses to generate document templates, extract records, execute processes, and evaluate decisions.

## Quick Start

```bash
# Scaffold a blank shape
shape init my-shape

# Or copy an existing shape as a starting point
shape init my-shape --from team-development

# Validate your shape
shape validate my-shape

# Test it by activating
shape activate my-shape
```

Shape files live in `.meridian/shapes/` (project-level) or `~/.meridian/shapes/` (user-level).

## Heading Hierarchy

The heading structure is the backbone of deterministic parsing. Follow it exactly:

```markdown
# Shape Name                          # H1: REQUIRED — shape identity
> One-line description                # Blockquote: REQUIRED — summary

## Philosophy                         # H2: Optional free-form prose
## Guiding Principles                 # H2: Optional bulleted list
## Structure                          # H2: Optional mermaid diagram

## Documents                          # H2: Context primitives
### Subtype Name                      # H3: Individual subtype
> Description                         # Optional blockquote
#### Structure                        # H4: Document sections (Context only)
#### Attributes                       # H4: Property definitions
#### Status Flow                      # H4: Lifecycle transitions
#### Relationships                    # H4: Edges to other subtypes
#### Instructions                     # H4: Claude Runner directives
#### Children                         # H4: Auto-bootstrap child entries

## Roles                              # H2: Role primitives
### Role Name                         # H3: Individual role
| Profile | Capabilities | Agents |   # Config table (between > and ####)
#### Instructions                     # H4: System prompt for role holders
#### Responsibilities                 # H4: Accountability table

## Tasks                              # H2: Work primitives
### Work Subtype Name                 # H3: Individual work type

## Decisions                          # H2: Condition primitives
### Gate Name                         # H3: Individual condition
#### Inputs                           # H4: What data is needed
#### Outcomes                         # H4: Possible results
#### Logic / Criteria                 # H4: Evaluation mode + criteria

## Processes                          # H2: Process primitives
### Process Name                      # H3: Individual process
#### Trigger                          # H4: What starts it
#### Sequence                         # H4: Ordered execution steps

## Relationships                      # H2: Summary table (optional)
```

### Section Name Mapping

| H2 Name | Primitive Type | Aliases |
|---------|---------------|---------|
| `Documents` | Context | `Context` |
| `Roles` | Role | — |
| `Tasks` | Work | `Work` |
| `Decisions` | Condition | `Conditions`, `Gates` |
| `Processes` | Process | — |

## Five Primitives

### Work

Things that get done. Has status, ownership, completion criteria. Recursive — Work can contain Work.

Examples: Story, Task, Epic, Bet, Scope, Research Item.

### Context (Documents)

Information that supports work. Plans, briefs, specs, knowledge bases. Created, maintained, and referenced — not "completed" like Work.

Examples: Design Brief, PRD, Architecture Doc, Knowledge Base.

### Role

The hat you wear, not who you are. Defines responsibilities, instructions, and session configuration.

A participant may hold multiple roles. A role may be held by multiple participants. Roles can specify a configuration table with Profile, Capabilities, and Agents columns. When assigned, the role's instructions lead the system prompt and the profile provides behavioral configuration (tools, model, permissions).

Examples: Team Lead, Developer, Reviewer, Product Owner.

#### Role Configuration Table

Between the description blockquote and the first H4 subsection, roles can have a config table:

```markdown
### Team Lead

> Owns the plan, delegates work.

| Profile | Capabilities | Agents |
|---------|--------------|--------|
| coordinator | team-lead, shapesmith | — |

#### Instructions
...
```

- **Profile**: `.meridian/profiles/<name>.md` — behavioral config (tools, model, permissions)
- **Capabilities**: comma-separated `.meridian/capabilities/<name>.md` names
- **Agents**: comma-separated `.claude/agents/<name>.md` names (available as sub-agents)

All three columns required. Use `—` for empty.

### Process

Repeatable sequences of steps involving roles, decisions, and state transitions. Triggered by events, executed step-by-step.

Examples: Sprint Planning, Code Review, Story Kickoff.

### Condition (Decisions/Gates)

What must be true before proceeding. Evaluated using one of three modes:
- **auto** — programmatic field checks against record data
- **smart** — Claude Runner evaluates criteria and returns structured JSON
- **authority** — whoever holds the assigned role has sign-off power

Examples: Review Gate, Completion Gate, WIP Limit Check.

## Property Format

Properties go in the `#### Attributes` subsection:

```markdown
- name: type, constraints — description
```

### Supported Types

| Type | Syntax | Example |
|------|--------|---------|
| String | `string` | `- title: string, required — clear name` |
| DateTime | `datetime` | `- created_at: datetime — when created` |
| Number | `number` | `- priority: number — sort order` |
| Boolean | `boolean` | `- is_blocked: boolean — whether blocked` |
| List | `list` | `- tags: list — categorization labels` |
| Reference | `reference → Target` | `- assigned_to: reference → Developer` |
| Enum | `val1 \| val2 \| val3` | `- status: todo \| wip \| done` |

### Nested Properties

List-type properties can have indented children:

```markdown
- review_log: list — history of review attempts
  - reviewer: reference → Reviewer — who reviewed
  - decision: approved | revision_needed — outcome
  - feedback: string — review comments
```

Children are indented by 2+ spaces under the parent.

### Implicit Properties

Every subtype implicitly has `id`, `primitive_type`, and `subtype`. Do not declare these unless you want to override the defaults (e.g., to specify a custom ID prefix).

### Constraints

`required` is the only recognized constraint. Place it after the type, before the em dash:

```markdown
- title: string, required — the title
```

## Status Flow

### Simple Chain

```markdown
#### Status Flow

draft → active → archived
```

### Branching

```markdown
#### Status Flow

draft → active → done
draft → active → blocked → active
active → cancelled
```

### Transition Table

```markdown
#### Status Flow

Valid transitions:
- draft → active (all required fields populated)
- active → in_review (work completed)
- in_review → done (review passed)
- in_review → active (review requested changes)
```

Status values must match the enum values in a status property if one is defined.

## Relationship Format

### Per-Subtype (in the subtype's H4 section)

```markdown
#### Relationships

| Edge | To | Description |
|------|----|-------------|
| CONTAINS | Task | Story is composed of Tasks |
| INFORMS | Story | Brief provides context |
```

### Summary Table (at document end)

```markdown
## Relationships

| From | Edge | To | Description |
|------|------|----|-------------|
| Design Brief | INFORMS | Story | Brief provides context |
| Story | CONTAINS | Task | Story is composed of Tasks |
| Team Lead | OWNS | Story | Lead is responsible |
```

### Edge Naming

Use UPPER_SNAKE_CASE present-tense verbs: `CONTAINS`, `INFORMS`, `OWNS`, `ASSIGNS`, `WORKS_ON`, `REVIEWS`, `GUARDS`, `TRIGGERS`, `PRODUCES`.

All target names must reference subtypes defined in the shape.

## Process Sequence

```markdown
#### Sequence

1. Step Name: SubtypeName - RoleName
2. DecisionName (decision)
   - outcome_a → 3
   - outcome_b → 1
3. Next Step: SubtypeName - RoleName
4. End
```

### Step Types

| Format | Type | Description |
|--------|------|-------------|
| `N. Name: Subtype - Role` | Task | A role performs work on a subtype |
| `N. DecisionName (decision)` | Decision | Evaluates a Condition, branches |
| `N. ProcessName (process)` | Process | Invokes another Process |
| `N. End` | End | Process terminates |

Decision branches map outcomes to step numbers. Branching backward creates loops (bounded by the engine's 50-step limit).

## Condition Format

```markdown
### Review Gate

> Checks whether completed work meets acceptance criteria.

#### Inputs

- The Task record (done_when, status fields)
- Any output or artifacts produced

#### Outcomes

- **approved**: Work meets criteria, proceed
- **revision_needed**: Work needs changes, return to developer

#### Logic / Criteria

Evaluation mode: smart

Criteria:
- All acceptance criteria in done_when are demonstrably met
- Work is consistent with the Design Brief's constraints

#### Instructions

Evaluate the completed task against its acceptance criteria.
Be specific about what passes and what doesn't.
```

### Evaluation Modes

- **auto**: Criteria must be field-level checks the engine can evaluate programmatically. Patterns: "field is populated", "array is not empty", "most recent entry has field X", "all related records have status Y".
- **smart**: Criteria can be nuanced. Claude Runner evaluates and returns a structured JSON outcome.
- **authority**: The assigned role holder makes the decision. No automated evaluation.

## Children (Auto-Bootstrap)

The `#### Children` subsection on a Context or Work primitive declares that when this document is completed, its subsections should automatically bootstrap entries in the next-tier child template. This replaces blank placeholder entries with pre-populated entries — one per subsection in the parent document.

### Format

```markdown
#### Children

> Description of what each subsection becomes.

- target: target_subtype_name
- property_name: type, constraints
- another_property: enum_val1 | enum_val2
```

The first line (`- target: subtype_name`) identifies which child primitive receives the bootstrapped entries. Remaining lines define properties that map to the child's attributes — these use the same property syntax as `#### Attributes`.

### Example

```markdown
### Implementation Plan

> Breaks the design into ordered phases.

#### Structure

- **Overview:** High-level implementation approach

#### Attributes

- title: string, required
- status: draft | active | complete

#### Children

> Each subsection becomes an Implementation Task.

- target: implementation_task
- title: string, required
- status: todo | in_progress | done
- phase: string
- scope: string
- parent_id: reference → implementation_plan
```

When the Plan document is completed with subsections like "Database Layer", "API Layer", "Frontend", the generated Task template will contain three pre-filled entries instead of one blank placeholder — each with the subsection's title, content mapped to the `scope` field, `parent_id` set to the plan record's ID, `status` set to the first enum value (`todo`), and `phase` set to the section title.

### How It Works

1. User fills in the parent document with `### Subsection Name` headings under each entry
2. `shape complete` extracts records including subsection content as properties
3. When the tier advances and child templates generate, the system checks if the parent primitive has `#### Children`
4. If yes, each subsection in the parent record becomes a `BootstrappedEntry` in the child template
5. Fields are mapped: `parent_id` from the parent record ID, `status` from the first enum value, `phase` from the section title, and content to the best-matching string field (`scope` > `acceptance_criteria` > `description`)

### Rules

- `target` must reference a subtype defined elsewhere in the shape
- Properties listed in Children should be a subset of the target subtype's attributes
- Structure fields and metadata fields on the parent are excluded from subsection detection — only custom content sections become child entries
- If the parent record has no subsections, the child template falls back to a single blank placeholder entry

## Custom Parser Definitions

Custom parsers allow Execute steps to parse command output into structured data using declarative YAML definitions. Parser definitions are loaded from `.meridian/parsers/*.yaml` (project-level) and `~/.meridian/parsers/*.yaml` (user-level). Project-level definitions override user-level definitions with the same name.

### Parser Formats

Four formats are available, all sharing a common `return` field for data extraction.

#### JSON Format

For commands outputting a single JSON object:

```yaml
name: health-check
format: json
schema: |
  { "type": "object", "properties": { "status": {"type": "string"}, "errors": {"type": "array"} } }
return:
  status: status
  error_count: count(errors)
  critical: errors where severity == "critical"
```

Note: The fields `success` and `exit_code` are reserved. If the command output contains fields with these names, they are overwritten with the actual command exit status values.

#### NDJSON Format

For commands outputting one JSON object per line with multiple message types (e.g., `cargo check --message-format=json`):

```yaml
name: cargo-full
format: ndjson
discriminator: reason
schemas:
  compiler-message:
    condition: reason == "compiler-message"
    schema: |
      { "type": "object", "properties": { "level": {"type": "string"}, "text": {"type": "string"} } }
    extract:
      level: message.level
      text: message.message
      code: message.code.code
      file: message.spans[0].file_name
      line: message.spans[0].line_start
  compiler-artifact:
    condition: reason == "compiler-artifact"
    extract:
      name: target.name
      fresh: fresh
filter:
  include: compiler-message, compiler-artifact
  exclude_where: level == "note"
return:
  errors: compiler-message where level == "error"
  error_count: count(compiler-message where level == "error")
  warning_count: count(compiler-message where level == "warning")
```

#### Text Format

For commands with predictable text output (e.g., `tsc`). Named regex patterns with capture groups:

```yaml
name: tsc
format: text
patterns:
  diagnostic: '^(?P<file>.+)\((?P<line>\d+),(?P<column>\d+)\): (?P<severity>error|warning) (?P<code>TS\d+): (?P<message>.+)$'
  summary: '^Found (?P<count>\d+) error'
return:
  diagnostics: diagnostic
  errors: diagnostic where severity == "error"
  error_count: count(diagnostic where severity == "error")
return_type: json
```

#### AI Format

For complex or unpredictable output, parsed by Claude:

```yaml
name: smart-review
format: ai
output_format: structured
prompt: |
  Parse the following build output. Extract errors and warnings.
  {output}
schema: |
  { "type": "object", "properties": { "errors": {"type": "array"}, "summary": {"type": "string"} } }
return:
  errors: errors
  error_count: count(errors)
  summary: summary
```

Use `{output}` and `{stderr}` placeholders in the prompt to place command output at specific positions. If no placeholders, output is appended after the prompt.

### Return Expression Language

The `return` field uses a small expression language shared across all formats:

| Expression | Result | Description |
|---|---|---|
| `path.to.field` | Single value | Direct JSON path extraction |
| `type_name` | Array | All items of a named type/pattern |
| `type_name.field` | Array | One field from each item |
| `type_name where field == value` | Array | Filtered items |
| `count(expr)` | Integer | Count of items |
| `count(expr where condition)` | Integer | Count matching a condition |
| `sum(expr.field)` | Number | Sum of a numeric field |
| `first(expr)` | Single value | First item from collection |

Where conditions support: `==`, `!=`, `>`, `<`, `>=`, `<=`, `AND`, `OR`, `NOT`.

### Using Custom Parsers in Workflows

Reference a custom parser by name in Execute steps:

```yaml
- name: Type Check
  kind: execute
  command: tsc --noEmit --pretty false
  parser: tsc
  extract:
    - error_count
    - warning_count
```

## Validation Checklist

Before activating, run `shape validate <name>` and `shape inspect <name>` to verify:

1. Exactly one H1 heading exists
2. A blockquote immediately follows H1
3. At least one H3 subtype under a recognized H2 section
4. Property types are valid (`string`, `datetime`, `number`, `boolean`, `list`, `reference → Target`, or pipe-separated enums)
5. `required` is the only constraint
6. No duplicate property names within a subtype
7. Status flow values match enum properties
8. Relationship targets reference defined subtypes
9. Process sequence step targets are valid step numbers
10. Decision/process references name defined Condition/Process subtypes
11. `shape inspect` shows no warnings — all Work primitives have `#### Structure` sections (required for document generation), no orphan roles, no unconnected gates

## Design Tips

- **Start minimal.** A shape with one Work type and three attributes is valid and useful. Add complexity only when needed.
- **Inspect before activating.** Run `shape inspect <name>` to see the full tier graph, which primitives produce documents, and any warnings. Catches issues like Work primitives missing Structure sections before they cause silent tier-advancement failures.
- **Tier order matters.** Root primitives (no inbound INFORMS/INFORMED_BY edges) become tier 0. Plan your relationships so the dependency cascade makes sense.
- **Instructions are system prompts.** Write them as direct "You are..." directives for Claude Runner, not descriptions of what instructions would say.
- **One responsibility per role.** Prefer distinct roles (Lead, Developer, Reviewer) over one role with many hats.
- **Conditions should be evaluable.** Auto-mode criteria must map to field checks. If you need judgment, use smart mode.
- **Reference the spec.** The full specification is at `crates/shapes/spec/shape-spec.md` and the canonical example is at `docs/design/shapes/team_shape.md`.
