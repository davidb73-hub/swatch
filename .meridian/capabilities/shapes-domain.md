---
name: shapes-domain
description: Domain expertise for the Shape Methodology system — shape definitions, engine execution, triggers, processes, conditions, and the shapesmith CLI. Add when working on shape automation, process execution, or methodology features.
tools: Read, Glob, Grep, Bash
---

## Shapes Domain

You are working in the Shape Methodology domain. Shapes are Meridian's meta-model for structured workflows — any repeatable process can be encoded as a shape and executed with automation.

### Key Files

**Shape definitions and parsing:**
- `crates/shapes/` — Shape definition parsing, validation, five primitives (Work, Context, Role, Process, Condition)
- `crates/shapes/src/parser.rs` — Markdown → Shape definition parsing
- `crates/shapes/src/types.rs` — Primitive types, attributes, status flows, relationships

**Engine:**
- `crates/engine/` — Shape automation engine
- `crates/engine/src/lib.rs` — Exports, trigger module
- `crates/engine/src/automation.rs` — ShapeAutomation: auto-complete on document save
- `crates/engine/src/process.rs` — ProcessQueueExecutor: step-by-step process execution with ExecutionContext
- `crates/engine/src/trigger.rs` — TriggerPattern parsing, TriggerDetector for process activation
- `crates/engine/src/decision.rs` — Structural decision detection (auto, smart, authority modes)

**CLI:**
- `crates/shapesmith/` — Shape CLI: status, activate, complete, validate, init, pull, log

**Server:**
- `crates/server/src/api/shapes/` — Shape REST API endpoints

**Active shape data:**
- `.meridian/active/shape.md` — Current shape definition
- `.meridian/active/schema.json` — JSON schemas for records
- `.meridian/active/data.jsonl` — Extracted records
- `.meridian/active/manifest.json` — Tier state, documents, metadata
- `.meridian/active/documents/` — Document templates and filled documents

### Patterns

- **Five primitives**: Work, Context, Role, Process, Condition/Gate — everything is composed from these
- **Tier cascade**: Documents organized by dependency (tier 0 = root, tier 1 = informed by tier 0, etc.)
- **Auto-complete**: `ShapeAutomation` watches for document saves and extracts records
- **Trigger detection**: Process triggers parsed from Condition names and matched against state changes
- **Decision modes**: `auto` (deterministic), `smart` (Claude Runner evaluation), `authority` (role holder signs off)
- **PendingAuthority**: Authority gates return distinct status, not "failed"
- **Shared data_lock**: `Arc<std::sync::Mutex<()>>` between ShapeAutomation + ShapesState (HTTP API)
- **ExecutionContext**: Includes `role_members: HashMap<String, Vec<String>>` for resolving process step actors

### Known Issues

- Shape docs must be pure markdown (no JSON schemas in the definition file), parseable programmatically
- AI profiles/capabilities exist for shape work: shape-operator profile, shapesmith + shape-authoring capabilities
