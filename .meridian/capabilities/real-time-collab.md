---
name: real-time-collab
description: Domain expertise for Real-time Collaboration — collaborative canvas (Yjs/CRDT), LiveKit voice/video, and WebSocket-driven features. Add when working on real-time sync, canvas, or voice/video features.
tools: Read, Glob, Grep, Bash
---

## Real-time Collaboration Domain

You are working in the Real-time Collaboration domain. This covers the collaborative canvas with CRDT sync and the LiveKit-based voice/video system.

### Key Files

**Canvas:**
- `crates/canvas/` — Canvas element types, operations
- `crates/server/src/api/canvas.rs` — Canvas REST API
- `crates/server/src/ws/canvas.rs` — Canvas WebSocket (Yjs/CRDT sync)
- `apps/web/src/features/canvas/` — Collaborative infinite canvas UI

**LiveKit:**
- `apps/web/src/features/livekit/` — Voice/video room UI, token management
- LiveKit server runs on ports 7880 (HTTP/WS), 7881 (RTC TCP), 7882 (RTC UDP)

### Patterns

- Canvas uses Yjs for CRDT-based real-time sync — all connected clients see the same state
- Canvas elements are CRUD via REST, real-time updates via WebSocket
- LiveKit tokens are generated server-side and passed to the frontend for room connection
- Voice/video rooms are separate from messaging rooms (different systems, different purposes)

### Known Issues

- Canvas design doc at `docs/design/shared-canvas.md` — may be out of date
- LiveKit architecture doc at `docs/architecture/voice-agent-architecture.md`
