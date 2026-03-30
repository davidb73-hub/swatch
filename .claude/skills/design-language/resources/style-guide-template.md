# Style Guide Template

This resource helps you assemble your design tokens and visual vocabulary into composition rules - how tokens combine to create consistent, cohesive UI.

**Output:** A style guide document saved to `design/style-guide.md`.

---

## What a Style Guide Does (That Tokens Don't)

Tokens tell you **what** the values are. A style guide tells you **how** to combine them:

- Tokens say the accent colour is `#6366f1` and card radius is `12px`
- The style guide says accent colour is only used for interactive elements, never for static decoration, and cards always sit on the surface layer with `lg` shadow, never directly on the base

---

## Guide Sections

Build each section by discussing the questions, then document the rules.

### 1. Layout Architecture

Define the structural skeleton of the interface.

**Questions to resolve:**
- What is the overall page structure? (sidebar + main? header + main? full-bleed?)
- Is the sidebar persistent or collapsible? Width?
- What's the maximum width for main content? Centred or left-aligned?
- How does the layout adapt at breakpoints? (collapsed sidebar? stacked panels?)
- Is there a secondary panel (right-hand detail pane)?

**Document as:**
```markdown
## Layout Architecture

### Page Structure
[Describe the structural skeleton - what goes where]

### Sidebar
- Position: [left/right]
- Default state: [expanded/collapsed]
- Width: [expanded width] / [collapsed width]
- Breakpoint behaviour: [what happens on mobile/tablet]
- Surface treatment: [which surface type from vocabulary]

### Main Content
- Max width: [value]
- Alignment: [centred/left]
- Padding: [spacing token]

### Breakpoints
- Desktop: [>=1280px] - [layout description]
- Tablet: [>=768px] - [layout description]
- Mobile: [<768px] - [layout description]
```

### 2. Surface Composition

Define how surfaces layer and interact.

**Questions to resolve:**
- Which surfaces sit on which? (cards on ground, modals on overlay)
- Do glass surfaces appear everywhere, or only in specific roles?
- How do surfaces behave when they overlap? (modal over content, dropdown over card)
- What provides the "backdrop" for glass effects? (the base? blurred content?)

**Document as:**
```markdown
## Surface Composition

### Layer Stack (bottom to top)
1. **Base** - [properties, where it appears]
2. **Ground** - [properties, where it appears]
3. **Card** - [properties, where it appears]
4. **Elevated** - [properties, where it appears]
5. **Overlay** - [properties, where it appears]

### Glass Application Rules
- DO: Use glass for [specific elements: sidebar, modal backdrop, floating toolbar]
- DON'T: Use glass for [elements that need readability: body text containers, form fields]
- Glass over dark base: [specific combination]
- Glass over content: [specific combination]

### Border Rules
- Card borders: [when to show, when to omit]
- Section dividers: [border vs spacing vs both]
- Panel edges: [treatment for sidebar/main boundary]
```

### 3. Colour Application Rules

Define when and how colours are used (not what they are - that's tokens).

**Questions to resolve:**
- When does the accent colour appear? (buttons only? links? backgrounds? icons?)
- How are hover/focus/active states derived? (lighter? opacity? border?)
- What's the rule for semantic colours? (inline text, backgrounds, borders, icons?)
- Dark mode only, or light mode too? How do roles map between modes?

**Document as:**
```markdown
## Colour Application

### Accent Colour Usage
- Primary buttons: accent background, white text
- Secondary buttons: transparent background, accent border and text
- Links: accent text, no underline (underline on hover)
- Active navigation: accent-subtle background, accent text
- Badges/tags: accent-subtle background, accent text
- DO NOT use accent for: [static decoration, large background fills, body text]

### State Derivation
- Hover: [+10% lightness / opacity 0.8 / specific hover token]
- Focus: [2px ring in accent colour, 2px offset]
- Active: [darken 10% / scale down 98%]
- Disabled: [opacity 0.5 / specific muted token]

### Semantic Colour Rules
- Success: [where and how it appears]
- Warning: [where and how it appears]
- Destructive: [where and how it appears]
- RULE: Semantic colours are never used for non-semantic purposes
```

### 4. Typography Hierarchy

Define how type roles are applied to content.

**Questions to resolve:**
- How many heading levels are used in practice?
- What distinguishes heading levels? (size only? weight? colour?)
- When does monospace appear?
- Are there any uppercase treatments?
- How are labels styled vs body text?

**Document as:**
```markdown
## Typography Hierarchy

### Scale in Use
| Role | Font | Size | Weight | Line Height | Colour |
|---|---|---|---|---|---|
| Display | sans | 4xl | semibold | tight | primary |
| Heading 1 | sans | 2xl | semibold | tight | primary |
| Heading 2 | sans | xl | semibold | tight | primary |
| Heading 3 | sans | lg | medium | tight | primary |
| Body | sans | base | regular | normal | primary |
| Caption | sans | sm | regular | normal | secondary |
| Code | mono | sm | regular | normal | primary |
| Label | sans | sm | medium | tight | secondary |

### Rules
- Headings: never more than [n] levels deep in any view
- Body text max line length: [60-75 characters]
- Monospace: [when to use - data values, code, IDs, timestamps]
- Uppercase: [never / only for small labels / only for badge text]
```

### 5. Spacing Rhythm

Define how spacing tokens create visual rhythm.

**Document as:**
```markdown
## Spacing Rhythm

### Vertical Rhythm
- Between major sections: spacing-12 (48px)
- Between subsections: spacing-8 (32px)
- Between related items: spacing-4 (16px)
- Between tightly coupled items: spacing-2 (8px)

### Horizontal Rhythm
- Sidebar gutter (sidebar to content): spacing-6 (24px)
- Card internal padding: spacing-6 (24px)
- Grid gap between cards: spacing-4 (16px)
- Inline element gap (icon + text): spacing-2 (8px)

### Rules
- ALWAYS use tokens, never arbitrary pixel values
- Vertical spacing increases with visual separation (tighter within groups, looser between groups)
- Card padding is consistent regardless of card content
```

### 6. Interactive Patterns

Define how interaction states look and feel.

**Document as:**
```markdown
## Interactive Patterns

### Buttons
- Primary: [full description of appearance and states]
- Secondary: [full description]
- Ghost: [full description]
- Destructive: [full description]
- Sizes: [sm/md/lg with dimensions]
- Icon buttons: [square proportions, icon size]

### Links
- In body text: [colour, underline behaviour]
- In navigation: [colour, active state, hover state]

### Inputs
- Default: [background, border, text colour]
- Focus: [ring style, border change]
- Error: [border colour, message style]
- Disabled: [opacity, cursor]

### Cards (interactive)
- Hover: [shadow change? border change? slight translate?]
- Selected: [border accent? background tint?]
- Disabled: [opacity reduction]

### Navigation Items
- Default: [text colour, background]
- Hover: [background shift]
- Active/current: [accent treatment]
- With icon: [icon + text alignment, icon colour matching]
```

### 7. Do / Don't Examples

The most valuable part of a style guide. Document specific decisions.

**Document as:**
```markdown
## Do / Don't

### DO
- Use glass surfaces for navigation panels and overlays
- Use the accent colour sparingly - interactive elements only
- Maintain the spacing scale - resist custom pixel values
- Use borders for glass surfaces; use shadows for opaque elevated surfaces

### DON'T
- Don't use glass surfaces for body content containers (readability)
- Don't use the accent colour for large background fills
- Don't mix border-radius values - every surface maps to a token
- Don't add decorative gradients - the glass effect is the decoration
- Don't use opacity for text hierarchy - use the text colour tokens
```

---

## Assembling the Style Guide

Combine all sections into a single document:

```markdown
# Style Guide - [Project Name]

> This guide defines how design tokens combine into UI patterns.
> Tokens: `design/tokens.json` | Vocabulary: `design/visual-vocabulary.md`

## Layout Architecture
[Section 1 content]

## Surface Composition
[Section 2 content]

## Colour Application
[Section 3 content]

## Typography Hierarchy
[Section 4 content]

## Spacing Rhythm
[Section 5 content]

## Interactive Patterns
[Section 6 content]

## Do / Don't
[Section 7 content]
```

Save to `design/style-guide.md`.

---

## Using the Style Guide in Implementation

When starting a new implementation session:

1. Load `design/style-guide.md` as context
2. Load `design/tokens.json` for specific values
3. Build components that follow the guide's rules
4. When in doubt, refer to Do/Don't section
5. If something isn't covered, discuss and add it to the guide
