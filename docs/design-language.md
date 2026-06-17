# Design Language

This document describes the shared visual direction for Swatch.

## Purpose

Swatch is a collaborative style guide and design token playground. Each branch can explore a different visual direction. The strongest ideas are later harmonized into the shared design language on `main`.

## Design Principles

### 1. Token-first

Design decisions should be expressed through tokens wherever possible.

Primary token file:

```text
src/index.css
```

Core tokens include:

- `--background`
- `--foreground`
- `--card`
- `--primary`
- `--secondary`
- `--muted`
- `--accent`
- `--destructive`
- `--border`
- `--ring`
- `--radius`

Prefer semantic utility classes:

```tsx
className="bg-primary text-primary-foreground rounded-lg"
```

Avoid one-off hard-coded styling unless it is part of a deliberate experiment:

```tsx
className="bg-black text-white rounded-[11px]"
```

### 2. Systematic, not decorative

Visual choices should create a reusable system, not isolated styling. If a value appears more than once, consider turning it into a token or reusable component pattern.

### 3. Light and dark mode parity

Every major design decision should work in both themes:

- `:root` for light mode
- `.dark` for dark mode

When adding or changing tokens, update both modes unless the token is intentionally theme-independent.

### 4. Component compatibility

Components should remain compatible with:

- shadcn/ui
- cult-ui
- motion-primitives
- Tailwind CSS v4

These libraries share the same general token conventions, so token discipline keeps the system composable.

### 5. Accessible by default

Design experiments should still preserve:

- clear contrast
- visible focus states
- readable type sizes
- predictable interaction states
- keyboard and screen-reader compatibility

## Current Visual Foundation

### Typography

Primary font:

```css
--font-sans: "Geist Variable", sans-serif;
```

`--font-heading` currently maps to the same family:

```css
--font-heading: var(--font-sans);
```

### Radius

Base radius:

```css
--radius: 0.625rem;
```

Derived radii:

```css
--radius-sm
--radius-md
--radius-lg
--radius-xl
--radius-2xl
--radius-3xl
--radius-4xl
```

### Color Model

The project uses OKLCH color values for perceptual consistency.

Example:

```css
--background: oklch(1 0 0);
--foreground: oklch(0.145 0 0);
```

### Surface Tokens

Use surface tokens to communicate hierarchy:

- `--background` for the page canvas
- `--card` for contained surfaces
- `--popover` for floating surfaces
- `--muted` for low-emphasis areas
- `--border` for dividers and outlines

### Action Tokens

Use action tokens to express interactivity:

- `--primary` for the main action or brand emphasis
- `--secondary` for supporting actions
- `--accent` for selected, highlighted, or contextual states
- `--destructive` for dangerous actions
- `--ring` for focus and active affordances

## Branch Design Proposal Template

Each design branch should document its direction using this structure.

### Branch Name

```text
swatch/your-name
```

### Concept

Describe the visual idea in one or two paragraphs.

### Keywords

Examples:

- editorial
- playful
- minimal
- technical
- luxury
- warm
- brutalist
- soft
- cinematic

### Token Changes

| Token | Previous | New | Reason |
| --- | --- | --- | --- |
| `--primary` |  |  |  |
| `--background` |  |  |  |
| `--radius` |  |  |  |

### Component Changes

List any component-level changes.

### Screenshots

Add screenshots here.

### Open Questions

List unresolved design questions.

## Review Criteria

When comparing branch proposals, look for:

1. Does the direction have a clear point of view?
2. Are token changes systematic and reusable?
3. Does it work in light and dark mode?
4. Does it improve clarity, usability, or expressiveness?
5. Can the strongest parts be harmonized with other branches?
