# Visual Vocabulary

This resource helps you establish precise, shared terminology for every visual concept in your design language. Each term gets a definition, a description of what it looks like, and notes on where it appears.

**Output:** A vocabulary document saved to `design/visual-vocabulary.md`.

---

## Why Vocabulary Matters

If you say "glass panel" and the implementer interprets it differently each time, you get inconsistency. Vocabulary solves this by defining exactly what every visual concept means in your project.

**A good vocabulary entry has:**
- **Name** - what you call it
- **Definition** - what it is, precisely
- **Visual properties** - measurable characteristics (blur, opacity, border, shadow)
- **Where it appears** - which UI elements use this concept
- **What it's NOT** - common misinterpretations

---

## Core Concept Categories

Work through each category. Not all will apply to your project. Skip what's irrelevant.

### 1. Surfaces

Surfaces are the "material" that UI elements are made of. Define every distinct surface type in your interface.

**Common surface types:**

| Term | Typical Meaning | Properties to Define |
|---|---|---|
| **Base** | The underlying background of the entire viewport | Background colour/gradient, whether it's static or responsive |
| **Ground** | The main content area surface | Background, border treatment, how it sits on the base |
| **Card** | A contained content unit | Background, border, radius, shadow, padding |
| **Panel** | A structural division (sidebar, detail pane) | Background, border on dividing edge, width behaviour |
| **Glass** | A translucent surface with backdrop blur | Opacity, blur radius, border, tint colour |
| **Overlay** | A surface that covers other content (modals, drawers) | Background, opacity, backdrop behaviour, z-positioning |
| **Elevated** | A surface that appears raised | Shadow depth, background differentiation |
| **Inset** | A surface that appears recessed | Inner shadow, darker background |

**Conversation prompts for surfaces:**
- How many distinct surface types do you need?
- Can you name them in your own words? ("the sidebar thing", "the content cards")
- Which surfaces are translucent and which are opaque?
- Do surfaces have visible borders? All of them, or only some?
- What provides visual separation: shadows, borders, colour contrast, or spacing?

### 2. Depth and Layering

How surfaces stack and which appears "in front of" or "behind" others.

**Concepts to define:**

| Term | Meaning | What to Decide |
|---|---|---|
| **Layer order** | The stacking hierarchy of surfaces | Which surfaces sit on top of which? |
| **Depth cue** | How depth is communicated | Shadow? Blur? Opacity change? Scale? |
| **Backdrop** | What appears behind glass/translucent surfaces | Is it the base, or the content layer? |
| **Elevation scale** | Discrete depth levels | How many levels? (e.g., ground, raised, floating, overlay) |

**Conversation prompts:**
- How many depth levels does the interface need?
- Does the sidebar feel like it's floating over content, or is it a structural wall?
- When a modal appears, what happens to the content behind it? Dims? Blurs? Scales down?
- Are shadows your primary depth cue, or is it something else (blur, opacity)?

### 3. Colour Roles

Not specific hex values (those come in tokens), but the roles colours play.

**Standard colour roles:**

| Role | Purpose | Example Application |
|---|---|---|
| **Base** | Background, the canvas | Page background, surface fills |
| **Surface** | Foreground elements sitting on the base | Cards, panels, input backgrounds |
| **Primary text** | Main readable content | Body copy, headings |
| **Secondary text** | Supporting content, labels, captions | Metadata, timestamps, help text |
| **Muted text** | De-emphasised, tertiary information | Placeholders, disabled labels |
| **Accent** | Interactive, attention-drawing | Buttons, links, active states, badges |
| **Accent subtle** | Soft accent for backgrounds and borders | Selected row, active nav item background |
| **Success** | Positive confirmation | Save confirmation, valid input |
| **Warning** | Caution, attention needed | Approaching limits, review needed |
| **Destructive** | Danger, irreversible actions | Delete buttons, error messages |
| **Border** | Edge definition and separation | Dividers, input borders, card edges |

**Conversation prompts:**
- Do you want a single accent colour or multiple (primary + secondary accent)?
- Should the accent colour be used sparingly (just buttons and links) or broadly (highlights, badges, backgrounds)?
- How do you want to handle states: hover, focus, active, disabled? Colour shift, opacity change, or outline?
- What conveys "selected" or "active" in your language?

### 4. Typography Roles

Not font choices (those come in tokens), but how type functions.

**Standard typography roles:**

| Role | Purpose | Typical Treatment |
|---|---|---|
| **Display** | Hero text, page titles | Largest, heaviest weight |
| **Heading** | Section titles | Large, semibold/bold |
| **Subheading** | Subsection titles | Medium, medium weight |
| **Body** | Main readable content | Default size, regular weight |
| **Caption** | Labels, metadata, small annotations | Small, possibly lighter colour |
| **Code** | Monospace: data, identifiers, code | Monospace font, possibly different background |
| **Label** | Form labels, input annotations | Small, medium weight |

**Conversation prompts:**
- How many heading levels do you realistically need? (Most interfaces need 3-4)
- Should code/data text be visually distinct (different font) or integrated (same font, different weight)?
- Do you want uppercase labels/captions, or is that too aggressive?

### 5. Spacing Concepts

Not pixel values (tokens), but spatial relationships.

**Concepts to define:**

| Term | Meaning |
|---|---|
| **Gutter** | Space between major structural columns/panels |
| **Gap** | Space between items within a group (cards in a grid, list items) |
| **Padding** | Internal space within a surface (card padding, sidebar padding) |
| **Margin** | External space around a surface |
| **Section break** | Vertical space between distinct content sections |
| **Inline spacing** | Horizontal space between inline elements (icon and label, badge and text) |

**Conversation prompts:**
- Do you want a mathematical spacing scale (4-8-12-16-24-32-48-64) or a more organic feel?
- Should padding be consistent across all surfaces, or should different surfaces have different breathing room?
- How much space between sidebar and main content?

### 6. Motion Concepts

Not timing values (tokens), but how things move and why.

**Concepts to define:**

| Term | Meaning |
|---|---|
| **Enter** | How new elements appear |
| **Exit** | How elements disappear |
| **Transition** | How elements change state (hover, active, expanded) |
| **Navigate** | How view/page changes feel |
| **Respond** | Immediate feedback on interaction |
| **Load** | How content appears while data arrives |

**Conversation prompts:**
- Which of these need distinct motion treatment, and which should be instant?
- Should enter/exit be symmetrical (same animation in reverse)?
- Is there a directional logic? (New content slides in from the right, dismissed content exits left?)

### 7. Interactive State Model

How elements communicate their interactive state.

**States to define:**

| State | What it means | Common treatments |
|---|---|---|
| **Default** | No interaction | Base appearance |
| **Hover** | Cursor is over the element | Colour shift, slight elevation, cursor change |
| **Focus** | Keyboard/tab navigation | Ring, outline, border change |
| **Active/Pressed** | Currently being clicked | Scale down slightly, colour intensify |
| **Selected** | Chosen in a group | Background fill, border accent, checkmark |
| **Disabled** | Not available for interaction | Reduced opacity, muted colour, no cursor |
| **Loading** | Action in progress | Skeleton, shimmer, spinner |
| **Error** | Invalid state | Border/background colour shift, error message |

---

## Assembling the Vocabulary Document

Once you've worked through the relevant categories, produce a vocabulary document:

```markdown
# Visual Vocabulary - [Project Name]

## Surfaces
[Defined surface types with properties]

## Depth and Layering
[Layer order, depth cues, elevation scale]

## Colour Roles
[Role definitions - NOT specific values]

## Typography Roles
[Role definitions - NOT specific fonts/sizes]

## Spacing Concepts
[Relationship definitions - NOT specific pixel values]

## Motion Concepts
[Movement definitions - NOT specific durations]

## Interactive States
[State definitions with treatments]
```

Save to `design/visual-vocabulary.md`. This document is referenced by the tokens file (which assigns values) and the style guide (which defines composition rules).
