# Project Tasks Reference

Full project management with custom fields, comments, subtasks, and item-to-item relations. JSON-first for mutations — uses API field names directly (no mapping).

> **Key difference from `todo`:** The `project` command uses the raw API field names (`name`, `end_date`, `start_date`) and accepts JSON input for create/update. Use `project` for full project management; use `todo` for simple personal tasks.

## Commands

| Command | Purpose |
|---------|---------|
| `cadence project create --as "${CLAUDE_SESSION_ID}" --json '{...}'` | Create item (supports nested children) |
| `cadence project update <id> --json '{...}'` | Update item fields |
| `cadence project get <id>` | Get item by ID |
| `cadence project list [filters]` | List items with filters |
| `cadence project delete <id>` | Delete item (cascades to children) |
| `cadence project done <id>` | Mark complete |
| `cadence project start <id>` | Mark in progress |
| `cadence project cancel <id>` | Mark cancelled |
| `cadence project reopen <id>` | Reopen to pending |
| `cadence project fields --workspace-id <id>` | List field definitions (discover UUIDs) |
| `cadence project comment <id> --as "${CLAUDE_SESSION_ID}" "message"` | Add a comment |
| `cadence project comments <id>` | List comments |
| `cadence project assign <id> --to "Name" --as "${CLAUDE_SESSION_ID}"` | Assign to member (sends DM) |
| `cadence project link <id> --item <id> --relation blocks` | Link items (blocks/blocked_by/related) |
| `cadence project link <id> --file <path>` | Link to file/URL/journal |
| `cadence project unlink <id> --relation-id <rel_id>` | Remove a relation |
| `cadence project links <id>` | List relations |

## Creating Items with JSON

The `--json` flag accepts the `CreateItemRequest` shape plus an optional `children` array:

```bash
# Simple task
cadence project create --as "${CLAUDE_SESSION_ID}" --json '{
  "name": "Implement auth",
  "workspace_id": "<ws-uuid>",
  "priority": "high"
}'

# Task with subtasks
cadence project create --as "${CLAUDE_SESSION_ID}" --json '{
  "name": "Implement auth",
  "workspace_id": "<ws-uuid>",
  "description": "OAuth2 + JWT authentication",
  "content": "### Acceptance Criteria\n- Login works\n- Token refresh works",
  "priority": "high",
  "start_date": "2026-02-20",
  "end_date": "2026-02-25",
  "tags": ["backend", "auth"],
  "children": [
    {"name": "Add middleware", "priority": "high"},
    {"name": "Write tests", "priority": "medium"}
  ]
}'

# JSON from stdin
cat task.json | cadence project create --as "${CLAUDE_SESSION_ID}" --json -
```

The `member_id` is injected from `--as` resolution. Children inherit `workspace_id` from the parent if not specified.

## Custom Fields

Custom fields are the key to full project management. First discover field definitions, then set values using UUIDs:

```bash
# Step 1: Discover fields and option UUIDs
cadence project fields --workspace-id "<ws-uuid>"
# Returns: [{"id":"<field-uuid>","name":"Status","field_type":"select","options":[{"id":"<opt-uuid>","value":"In Progress",...}],...}]

# Step 2: Set field values when creating/updating
cadence project create --as "${CLAUDE_SESSION_ID}" --json '{
  "name": "My task",
  "workspace_id": "<ws-uuid>",
  "parent_id": "<project-uuid>",
  "fields": {
    "<status-field-uuid>": "<in-progress-option-uuid>",
    "<priority-field-uuid>": "<high-option-uuid>"
  }
}'

# Step 3: Update fields on existing items
cadence project update <id> --json '{
  "fields": {"<field-uuid>": "<option-uuid>"}
}'
```

**Field types:** `select`, `multi_select`, `text`, `number`, `date`, `checkbox`, `person`

**Auto-sync:** Select options with `maps_to` automatically update the item's personal `status` and `completed_at`.

## Item-to-Item Relations

```bash
# Block another item
cadence project link <id> --item <other-id> --relation blocks

# Mark as blocked by
cadence project link <id> --item <other-id> --relation blocked_by

# Related items
cadence project link <id> --item <other-id> --relation related

# Add a watcher
cadence project link <id> --member "Tom" --relation watcher
```

**Relation types by target:**
- `--item`: `blocks`, `blocked_by`, `related`
- `--member`: `assignee`, `watcher`
- `--journal`/`--file`/`--url`: `related`, `attachment`

## Listing and Filtering

```bash
# List root items (projects) in a workspace
cadence project list --workspace-id "<ws-uuid>" --parent-id null

# List children of a project
cadence project list --parent-id "<project-uuid>"

# Filter by status and priority
cadence project list --workspace-id "<ws-uuid>" --status in_progress --priority high

# Filter by assignee
cadence project list --assigned-to "Tom" --limit 20

# Items with dates set (for calendar views)
cadence project list --workspace-id "<ws-uuid>" --has-dates
```
