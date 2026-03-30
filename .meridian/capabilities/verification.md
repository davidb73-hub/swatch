---
name: verification
description: Cross-cutting verification patterns — goal-backward verification, three-level artifact checking (exists/substantive/wired), stub detection, anti-drift mechanisms, fix limits, and claim validation. Add when coordinating work, reviewing output, or validating sub-agent claims.
tools: Read, Glob, Grep, Bash
---

## Verification Patterns

These patterns apply across all domains. Use them when validating work, reviewing sub-agent output, or ensuring quality gates are met.

### Goal-Backward Verification

When someone claims work is done, verify at 3 levels in reverse order of what people usually check:

1. **Wired** — Is the code reachable? Is the route registered? Is the module exported? Does the test exercise the actual code path (not a mock)?
2. **Substantive** — Does it do what was asked? Not stubs, not empty bodies, not TODO comments. Read the actual implementation.
3. **Exists** — Are the files there? This seems obvious, but check it last because it's the least informative. A file can exist and still be empty.

Check wiring first because that's where claims most often fail — code exists and looks substantive, but it's never called.

| Exists | Substantive | Wired | Status |
|--------|-------------|-------|--------|
| Yes | Yes | Yes | VERIFIED |
| Yes | Yes | No | ORPHANED — exists but unreachable |
| Yes | No | — | STUB — placeholder, not real |
| No | — | — | MISSING |

### Stub Detection Patterns

**Component stubs:**
```
return <div>Component</div>
return <div>Placeholder</div>
return <div>{/* TODO */}</div>
return null
return <></>
onClick={() => {}}
onChange={() => console.log('clicked')}
onSubmit={(e) => e.preventDefault()}  // Only prevents default
```

**API route stubs:**
```
return Response.json({ message: "Not implemented" });
return Response.json([]);  // Empty array with no DB query
```

**Wiring red flags:**
```
fetch('/api/messages')  // No await, no .then, no assignment
await prisma.message.findMany()
return Response.json({ ok: true })  // Returns static, not query result

const [messages, setMessages] = useState([])
return <div>No messages</div>  // Always shows "no messages"
```

### Claim Validation

When a sub-agent or developer says "done":

1. **Don't read their summary.** Read the actual code they changed.
2. **Run the tests** they say pass — the specific test command, not "all tests."
3. **Check the git diff** — does it match what they claim?
4. **Trace from entry point** — can you reach the new code from a route, a CLI command, or a test?

### Evidence Before Claims

**NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE.**

If you haven't run the verification command in this message, you cannot claim it passes.

| Claim | Requires | Not Sufficient |
|-------|----------|----------------|
| Tests pass | Test command output: 0 failures | Previous run, "should pass" |
| Build succeeds | Build command: exit 0 | Linter passing, logs look good |
| Bug fixed | Test original symptom: passes | Code changed, assumed fixed |
| Agent completed | VCS diff shows changes | Agent reports "success" |
| Requirements met | Line-by-line checklist | Tests passing |

**Red flag phrases:** "Should work now", "I'm confident", "Looks correct", "It seems to work"
**Trust-building phrases:** "Verified N times — zero failures", "All tests pass including new regression test", "Exit code 0, output shows..."

### Anti-Drift Mechanisms

When working on multi-step tasks:

- **Deviation rules**: Auto-fix bugs, auto-fix missing functionality, auto-fix blocking issues, ASK about architectural changes.
- **Fix attempt limits**: 3 attempts max on the same issue. After 3, reassess whether you're solving the wrong problem.
- **Scope anchoring**: Re-read the original task description every 5 steps. Are you still working on what was asked?
- **Analysis paralysis guard**: If you've been reading code for 10 minutes without forming a concrete next action, narrow your focus.

### Anti-Pattern Scanning

After completing work, scan modified files for:

```bash
# TODO/FIXME/placeholder comments
grep -n -E "TODO|FIXME|XXX|HACK|PLACEHOLDER" "$file"
grep -n -E "placeholder|coming soon|will be here" "$file" -i
# Empty implementations
grep -n -E "return null|return \{\}|return \[\]|=> \{\}" "$file"
```

Categorize each: Blocker (prevents goal), Warning (incomplete), Info (notable).

### Iteration Caps

- **Max 2 CI iterations**: First push triggers tests. If failures, fix and push again. Stop after second push.
- **Rationale**: Diminishing marginal returns. The third attempt rarely succeeds if the first two didn't. Step back and reassess.
- **Apply to**: lint fixes, test fixes, build errors. Not to feature implementation (which may legitimately take many iterations).
