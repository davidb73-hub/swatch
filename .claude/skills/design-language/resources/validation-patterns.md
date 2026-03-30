# Validation Patterns

This resource helps you stress-test your design language against real UI scenarios. Walk through each pattern and verify that your tokens, vocabulary, and style guide produce consistent, attractive results.

**Output:** Notes on gaps, inconsistencies, or needed additions to the design language. Updates to tokens/style guide as needed.

---

## How to Use This

For each pattern below:

1. Describe what the component would look like using only your design language
2. Check: does the language fully specify it, or are you improvising?
3. If improvising, that's a gap - add it to the style guide
4. Check: does it feel consistent with the other patterns?

---

## Pattern 1: Navigation Sidebar

The sidebar is often the first thing people see and the most-used element.

**Describe using your language:**
- Surface type: [which surface from vocabulary?]
- Width: [which spacing token?]
- Background: [which colour token?]
- Border treatment: [right edge - border, shadow, or nothing?]
- Nav item default state: [text colour, background, padding]
- Nav item hover: [what changes?]
- Nav item active/current: [what changes?]
- Section grouping: [how are nav sections separated?]
- Collapse behaviour: [what happens when collapsed?]
- Mobile behaviour: [drawer? bottom nav?]

**Check for gaps:**
- Is the sidebar surface defined in your vocabulary?
- Can you specify the active state purely from tokens?
- Does the collapse animation use your motion tokens?

---

## Pattern 2: Data Table

Tables expose density and hierarchy decisions quickly.

**Describe using your language:**
- Container surface: [card? ground? glass?]
- Header row: [background, text style, border below]
- Body rows: [background, text style, row separator]
- Alternating rows: [yes/no, how differentiated?]
- Hover row: [what changes?]
- Selected row: [what changes?]
- Sort indicator: [icon, colour, position]
- Pagination: [component style]
- Empty state: [what appears when no data?]

**Check for gaps:**
- Is row hover defined in your interactive patterns?
- Does the table header use a defined typography role?
- Are cell padding values from your spacing scale?

---

## Pattern 3: Form

Forms test input styling, error states, and label hierarchy.

**Describe using your language:**
- Input background: [which colour token?]
- Input border: [default, focus, error]
- Label style: [which typography role?]
- Help text: [which typography role and colour?]
- Error message: [colour, icon, position]
- Required indicator: [how marked?]
- Button placement: [alignment, spacing from form fields]
- Group spacing: [between label and input, between fields]

**Check for gaps:**
- Are all input states (default, focus, error, disabled) specified?
- Does the error state use your semantic colour tokens?
- Is spacing between form elements consistent with your rhythm?

---

## Pattern 4: Card Grid

Cards test surface composition and spatial rhythm.

**Describe using your language:**
- Card surface: [which surface type?]
- Card radius: [which radius token?]
- Card padding: [which spacing token?]
- Card shadow: [which shadow token?]
- Grid gap: [which spacing token?]
- Card hover (if interactive): [what changes?]
- Card content layout: [image/title/description/action arrangement]
- Grid columns: [responsive breakpoints]

**Check for gaps:**
- Do all cards use the same surface treatment, or are there variants?
- Is the grid gap consistent with your spacing rhythm?
- Does card hover feel consistent with other hover states?

---

## Pattern 5: Modal / Dialog

Modals test overlay composition and focus management.

**Describe using your language:**
- Backdrop: [colour, opacity, blur?]
- Modal surface: [which surface type? glass or opaque?]
- Modal radius: [which radius token?]
- Modal shadow: [which shadow token?]
- Modal width: [fixed? responsive? max-width?]
- Header: [typography, border below?]
- Body: [padding, typography]
- Footer/actions: [button alignment, border above?]
- Enter animation: [which motion tokens?]
- Exit animation: [which motion tokens?]

**Check for gaps:**
- Is the backdrop treatment defined in your surface vocabulary?
- Does the modal entry feel consistent with your motion personality?
- Are modal actions styled the same as buttons elsewhere?

---

## Pattern 6: Toast / Notification

Toasts test temporal elements and semantic colours.

**Describe using your language:**
- Position: [top-right, bottom-centre, etc.]
- Surface: [which surface type?]
- Semantic colour integration: [how does success/warning/error show?]
- Typography: [title + description roles]
- Enter/exit animation: [which motion tokens? direction?]
- Auto-dismiss: [duration?]
- Close button: [style]

**Check for gaps:**
- Do toasts use the same surface as cards, or a distinct one?
- Is the semantic colour application consistent with other uses?

---

## Pattern 7: Empty State

Empty states test how the language handles absence.

**Describe using your language:**
- Container: [centred in main content? within a card?]
- Illustration/icon: [style, size, colour]
- Heading: [typography role]
- Description: [typography role, colour]
- Action button: [primary or secondary style?]
- Spacing: [vertical rhythm between elements]

**Check for gaps:**
- Is the empty state distinct enough from loading states?
- Does the illustration style match the overall aesthetic?

---

## Pattern 8: Loading State

Loading tests temporal feedback.

**Describe using your language:**
- Skeleton screens: [surface colour, animation]
- Shimmer: [gradient direction, colour, timing]
- Content placeholder shapes: [radius matching actual content]
- Full-page loading: [what appears?]
- Inline loading: [button loading, input loading]
- Transition from loading to content: [fade? instant swap?]

**Check for gaps:**
- Do skeleton shapes match the radius tokens of the actual content?
- Is the shimmer timing from your motion tokens?

---

## Pattern 9: Command Palette / Search

If your interface has a command palette or search overlay.

**Describe using your language:**
- Trigger: [keyboard shortcut, button]
- Overlay: [glass? opaque? centred? top-aligned?]
- Input: [style, size, placeholder]
- Results list: [item style, hover, selected]
- Category grouping: [how separated?]
- Empty results: [what shows?]
- Enter/exit: [motion tokens]

---

## Pattern 10: Dashboard / Metrics View

If your interface displays summary metrics or KPIs.

**Describe using your language:**
- Metric card: [surface, padding, layout]
- Metric value: [typography role - display? heading?]
- Metric label: [typography role]
- Trend indicator: [colour, icon, direction]
- Chart containers: [surface treatment, padding]
- Grid layout: [columns, gaps, responsive]

---

## Validation Summary

After walking through patterns, document:

```markdown
# Validation Notes

## Patterns Validated
[List of patterns checked]

## Gaps Found
- [Gap 1: description and which artefact needs updating]
- [Gap 2: ...]

## Inconsistencies Found
- [Inconsistency 1: description and resolution]
- [Inconsistency 2: ...]

## Artefact Updates Needed
- [ ] tokens.json: [what to add/change]
- [ ] style-guide.md: [what to add/change]
- [ ] visual-vocabulary.md: [what to add/change]
```

Apply the updates, then re-validate the affected patterns.
