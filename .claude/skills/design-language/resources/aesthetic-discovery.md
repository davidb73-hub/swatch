# Aesthetic Discovery

This is a guided conversation to surface your visual preferences for a specific project. Work through each dimension in order. For each one, I'll describe contrasting poles and ask you to place yourself on the spectrum.

**Baseline:** Read [Tom's Design DNA](toms-design-dna.md) first. The DNA document captures established preferences across projects. This conversation is about where a *specific project* sits relative to that baseline - confirming defaults, adjusting where needed, and adding project-specific decisions.

**Tom's known position is noted at the end of each dimension.** Use these as starting points, not assumptions - confirm each one for the project at hand.

**Output:** An aesthetic brief captured as a short markdown section at the end.

---

## How This Works

For each of the six dimensions below, I'll present two contrasting approaches. Your job isn't to pick one extreme - it's to tell me where you sit and why. Use whatever language feels natural: reference sites you've seen, describe feelings, show screenshots, point at things you like or hate.

I'll reflect back what I hear in precise terms. You correct me until it matches.

**Six dimensions:**

1. Surface Treatment
2. Colour Temperature
3. Spatial Model
4. Typography Voice
5. Motion Personality
6. Information Density

---

## Dimension 1: Surface Treatment

This is about what UI elements are "made of" - their materiality.

**Pole A: Flat and Opaque**
Solid backgrounds, hard edges, no blur effects. Material is paper or card. Think: GitHub's interface, Notion, classic Material Design. Surfaces are either fully opaque or fully transparent. Clean, no-nonsense.

**Pole B: Translucent and Layered**
Frosted glass, backdrop blur, semi-transparent overlays. Material is glass or ice. Think: macOS Sonoma control centre, Apple's visionOS, Vercel's dashboard. Surfaces reveal hints of what's behind them. Atmospheric, dimensional.

**In between:**
Many designs mix both. Solid main content areas with translucent navigation panels. Or flat cards over a subtly blurred background.

### Conversation prompts

- Which pole draws you in? How far toward it?
- Are there specific surfaces that should be translucent vs opaque?
- Do you want blur effects everywhere, or reserved for specific elements (overlays, sidebars, modals)?
- What opacity range feels right? Barely-there (5-15%) or noticeably frosted (20-40%)?
- Should surfaces have visible borders? If so, thin and luminous or subtle and muted?

### Tom's known position

Strongly toward Pole B, but with a critical nuance: the glass is so subtle it's hardly noticeable as glass. GraphSpace: 70-95% opacity on `#141414`, 12px blur. Meridian: `oklch(0.16 0.01 280 / 0.85)`, 12px blur. The purpose is functional - seeing graph nodes through the panels for spatial context - not decorative. If someone points at it and says "glassmorphism", it's too obvious. Borders near-invisible: `rgba(255,255,255, 0.04-0.08)`. Prefers shadow and background-shift over drawn lines. Panels float with 16px margin, `rounded-xl` corners.

**For this project:** Confirm the glass is justified (is there underlying content to see through to?). If not, the surfaces should be opaque but still floating and soft-edged.

### What to capture

```
Surface Treatment: [e.g., "Predominantly translucent. Glass surfaces for navigation
and overlay panels. Content areas slightly more opaque for readability.
Borders: thin (1px), white at 15-20% opacity. Blur: 16-24px backdrop-blur."]
```

---

## Dimension 2: Colour Temperature

This is about the emotional temperature of your palette - not just which colours, but what they convey.

**Pole A: Warm and Rich**
Ambers, terracottas, warm greys, cream backgrounds. Think: leather-bound notebook, candlelit room. Inviting, established, human. Accents in gold, coral, burnt orange.

**Pole B: Cool and Technical**
Blue-greys, slate, icy whites, cool purples. Think: mission control, laboratory, deep ocean. Precise, capable, modern. Accents in electric blue, cyan, violet.

**In between:**
Neutral base (true greys) with warm or cool accent splashes. Dark mode can read as either depending on background tint (warm charcoal vs cool slate).

### Conversation prompts

- Is this a dark-mode-first or light-mode-first interface? Both equally?
- What's the base background? Pure black (#000), near-black (#0a0a0a), dark grey (#1a1a1a), tinted dark (#0f172a slate)?
- What colour family should the primary accent be? Blue, purple, green, amber, something else?
- Should the palette feel monochromatic (one hue, many shades) or complementary (contrasting hues)?
- What about text? Pure white on dark, or slightly muted (grey-100, grey-200)?
- Any colours you actively dislike or want to avoid?

### Tom's known position

Not dogmatically dark. The principle is: background/surface colours should be muted, burnt, tarnished, brushed - they recede, creating a canvas for content colour to pop against. Current projects are dark-mode-first (`#0a0a0a` to `#121218`) with single cyan accent (`#06b6d4` / `#22d3ee`), but a burnt orange primary could work if it's the receding kind, not the shouting kind. Key rule: colour adds to meaning (graph nodes, status, data), never decorates chrome. No colourful headers, no gradient backgrounds, no accent-coloured large fills.

**For this project:** What's the primary accent? Does the project need dark mode, light mode, or both? What colour family fits the content domain?

### What to capture

```
Colour Temperature: [e.g., "Cool-leaning, dark-mode-first. Base: slate-900 (#0f172a)
to slate-950. Accent: electric indigo for interactive elements, muted cyan for
secondary. Text: grey-100 (#f1f5f9) primary, grey-400 (#94a3b8) secondary.
Avoid: warm oranges, reds except for destructive actions."]
```

---

## Dimension 3: Spatial Model

This is about how space and layout work - the geometry of your interface.

**Pole A: Dense and Efficient**
Compact spacing, information-rich screens, small text, tight gutters. Think: Bloomberg terminal, Jira, VS Code. Every pixel earns its place. Power users prefer density.

**Pole B: Open and Breathable**
Generous whitespace, large text, wide gutters, content centered with margins. Think: Stripe docs, Linear, Notion. Room to think. Clarity over density.

**Layout patterns to consider:**
- **Sidebar + main content** (fixed left nav, scrollable main area)
- **Split panel** (sidebar + content + detail panel)
- **Card grid** (masonry or uniform grid of content cards)
- **Full-bleed sections** (edge-to-edge content blocks stacked vertically)

### Conversation prompts

- How much content needs to be visible at once? Is this a heads-up-display or a reading environment?
- Sidebar: left, right, or both? Collapsible? Fixed or floating?
- What's the primary content layout: single column, two-column, grid?
- Should the interface feel like a tool (dense, many controls) or a story (spacious, guided)?
- What's the maximum comfortable width for content? Full viewport? Constrained (max-width)?
- How much vertical rhythm do you want between sections?

### Tom's known position

Canvas-first: full-screen background, everything floats above. Sidebar(s) that collapse fully, floating 16px from edges. Mission Control pattern at the bottom for tuning controls. Tiling window manager for multi-panel work. Dense in control surfaces, comfortable in content areas. Content constrained but not cramped. The interface should feel like a tool, but a tool you enjoy using - not a magazine, not a Bloomberg terminal, somewhere purposeful in between. Function and form are the same thing - you couldn't imagine them apart.

**For this project:** Is this a canvas-first app (graph, visualization)? A content-first app (reading, data display)? A workflow tool? This determines the spatial model.

### What to capture

```
Spatial Model: [e.g., "Moderately open. Left sidebar (collapsible, ~260px).
Main content constrained to max-width 960px, centred. Generous vertical spacing
(32-48px between sections). Card-based content presentation. Not cramped,
but not wastefully spacious. Tool-adjacent, not magazine."]
```

---

## Dimension 4: Typography Voice

This is about what your type says before anyone reads a word - its personality.

**Pole A: Geometric and Clean**
Inter, Manrope, Plus Jakarta Sans, Geist Sans. Neutral, modern, gets out of the way. The interface speaks through layout and colour, not letterforms. Professional default.

**Pole B: Characterful and Distinctive**
DM Sans, Space Grotesk, Outfit, Satoshi, Clash Display. The type itself has personality - quirky terminals, distinctive letter shapes, visible design intent. The font is part of the brand.

**Monospace consideration:**
Developer tools, data-heavy interfaces, and technical products often benefit from monospace type for code, numbers, and identifiers. JetBrains Mono, Fira Code, Berkeley Mono, Geist Mono.

### Conversation prompts

- Should the type feel invisible (serve content) or present (have character)?
- How many weights do you typically use? Light/Regular/Medium/Bold? Or just Regular/Semibold?
- What about heading style: same family as body (weight/size distinction only) or different family?
- Do you need monospace for any elements (data, code, IDs, timestamps)?
- Any fonts you've seen and liked? Any you actively dislike?
- Size preference: compact (14px body) or comfortable (16px body)?

### Tom's known position

Clean but not invisible. Current: DM Sans for UI, JetBrains Mono for data/code. Body at 14-15px. Headings use same family with weight/size differentiation only. Three weights: regular, medium, semibold. No light/thin weights ever - readability concern (dyslexia consideration). Line-height 1.5 body, 1.2 headings. Negative letter-spacing on headings (-0.02em). The type shouldn't draw attention to itself, but it shouldn't be invisible either.

**For this project:** Do the current font choices work, or does this project warrant something different?

### What to capture

```
Typography Voice: [e.g., "Clean but not invisible. Geist Sans for UI,
Geist Mono for data/code. Body: 15px, comfortable. Headings: same family,
semibold weight, larger size. Three weights used: regular, medium, semibold.
No light weights (readability concern). Line-height: 1.5 body, 1.2 headings."]
```

---

## Dimension 5: Motion Personality

This is about how things move - transitions, animations, micro-interactions.

**Pole A: Minimal and Instant**
Snappy transitions (<150ms), no decorative animation. State changes are near-instant. The interface feels responsive and serious. Motion only when it communicates something (loading, success, error). Think: Notion, GitHub.

**Pole B: Choreographed and Expressive**
Staggered entrances, spring physics, parallax, page transitions. The interface feels alive and polished. Motion is part of the aesthetic. Think: Stripe's website, Linear's transitions, Framer's playground.

**In between:**
Subtle easing on hover states and panel transitions (200-300ms), but no decorative flourishes. Quick and smooth, not theatrical.

### Conversation prompts

- Should the interface feel snappy-serious or smooth-polished?
- How should page/view transitions work? Instant swap, crossfade, slide?
- Should elements animate in when they appear (stagger, fade-up) or just be there?
- Hover states: instant colour change, or gentle fade?
- Do you like spring physics (slight overshoot, bounce) or clean eases?
- Loading states: skeleton screens, shimmer, spinner?

### Tom's known position

Smooth but restrained. Panel transitions: 200-300ms ease-out. Hover states: 150ms. Spring physics only for window snapping (stiffness 400, damping 35). No staggered entrances, no decorative flourishes, no bounce. Skeleton screens for loading, never spinners. The interface should feel responsive, not theatrical. Instant during drag/resize (duration: 0), smooth on release. If it makes someone go "oh cool, animation" it's too much.

**For this project:** Does this project need window snapping/spring physics, or simpler transitions?

### What to capture

```
Motion Personality: [e.g., "Smooth but restrained. Panel transitions: 200-250ms
ease-out. Hover states: 150ms colour transition. No staggered entrances
or spring physics. Skeleton screens for loading, never spinners.
Sidebar collapse/expand: animated (300ms). Page transitions: instant swap
with subtle content fade (100ms)."]
```

---

## Dimension 6: Information Density

This is about how much you show at once and how you manage complexity.

**Pole A: Everything Visible**
All data, all controls, all navigation always present. No hidden menus, no progressive disclosure. The user sees the full picture. Requires careful hierarchy to avoid overwhelm. Think: Grafana, financial dashboards.

**Pole B: Progressive and Curated**
Show the essential, reveal the rest on demand. Collapsible sections, drill-down patterns, contextual menus. The interface guides attention. Think: Linear, Notion, Apple Settings.

### Conversation prompts

- Is this a monitoring/analysis tool (see everything) or a workflow tool (focus on current task)?
- Should navigation show all options always, or group/collapse them?
- Tables and data: show all columns, or let users choose visible columns?
- Do you prefer expandable sections or separate pages/views for detail?
- How should secondary actions be accessed: always visible buttons, or contextual menus?

### Tom's known position

Progressive disclosure, but not afraid of density where it belongs. Mission Control is dense: 9-11px labels, 2-8px gaps, vertical faders packed together. Content areas are comfortable: 16-32px gaps. The rule is: control surfaces can be dense because you're adjusting, not reading. Content areas need room because you're reading. Secondary actions in contextual menus. Navigation grouped and collapsed by default. The GraphSpace Mission Control nails this balance better than Meridian's.

**For this project:** Is there a Mission Control equivalent (tuning/adjustment surface)? How much data needs to be visible at once?

### What to capture

```
Information Density: [e.g., "Progressive disclosure, curated. Navigation grouped
by category, collapsed by default. Main view shows summary metrics;
drill into detail on click. Tables show 5-7 key columns, more available
via column picker. Secondary actions in contextual menus, not always-visible buttons."]
```

---

## Assembling the Aesthetic Brief

Once all six dimensions are explored, compile the captured statements into an aesthetic brief:

```markdown
# Aesthetic Brief

## Project: [Name]
## Date: [Date]

### Surface Treatment
[Captured statement from Dimension 1]

### Colour Temperature
[Captured statement from Dimension 2]

### Spatial Model
[Captured statement from Dimension 3]

### Typography Voice
[Captured statement from Dimension 4]

### Motion Personality
[Captured statement from Dimension 5]

### Information Density
[Captured statement from Dimension 6]

### Reference Points
[Sites, screenshots, or products mentioned during conversation]

### Anti-References (What We're NOT)
[Things explicitly rejected or disliked]
```

Save this to `design/aesthetic-brief.md` in the project. It becomes the north star for all subsequent design language work.

---

## Tips for the Conversation

**For the person guiding (Claude):**
- Show contrasts, not just descriptions. "A or B?" is easier than "describe what you want"
- Reflect back in precise terms and ask "does that match?"
- Don't assume. "Glass effect" can mean a dozen different things
- When someone says "I'll know it when I see it", propose something concrete to react to
- Watch for contradictions and surface them gently

**For the person discovering (you):**
- Screenshots are worth a thousand words. Share reference images if you can
- "I don't know" is a valid answer - we can come back to it
- Saying what you DON'T want is as useful as saying what you do
- It's fine to change your mind as the picture comes together
- Trust your gut reactions - if something feels wrong, it is wrong (for you)
