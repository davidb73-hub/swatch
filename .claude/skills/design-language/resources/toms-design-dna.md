# Tom's Design DNA

This is the baseline design philosophy. Every project starts here. Read this before doing any design work.

---

## The Five Tenets

### 1. Colour adds, never distracts

The UI chrome should be muted, burnt, tarnished, brushed - whatever the palette, the surfaces are restrained. This gives meaningful colour room to breathe. Graph nodes, syntax highlights, status indicators, data visualisations - that's where colour earns its place. It tells a story there. Elsewhere it's noise.

This doesn't mean dark mode. It means the chrome is a canvas, not a painting. A burnt orange UI could work beautifully - as long as it's the kind of burnt orange that recedes, not the kind that shouts. Big bulky colourful headers don't belong here. Colour is reserved for things that mean something.

**Test:** Remove all the data/content colour. Does the remaining UI feel quiet? Good. Now put it back. Does the data colour pop against that quiet backdrop? Good.

### 2. Controls exist to be dismissed

Every control surface should have a collapsed state where it's either invisible or minimal. The default state of the UI is "just the content." Controls appear when summoned and retreat when released.

Mission Control slides down to a thin header. Sidebars collapse to nothing or a slim icon rail. Windows minimise to pills. The interface actively tries to get out of the way when you're done adjusting.

**Test:** Take a screenshot with all controls collapsed. Is it just the content? Good. Now open everything. Can you get back to clean in two keystrokes? Good.

### 3. Glass is a window, not a decoration

Translucency exists so you can see the underlying content through the chrome - maintaining spatial awareness of what's behind. It's functional: you see the graph nodes ghosting through the sidebar, which tells you something about context and position.

If the backdrop were a flat colour with nothing to see through to, you wouldn't bother with glass at all. The blur is subtle enough that you'd never point at it and say "glassmorphism." It's more like looking through a very dark window at night.

**Test:** Replace the glass with a solid opaque panel. Did you lose useful spatial information? If yes, the glass was justified. If no, it was decoration - remove it.

### 4. Nothing unwanted happens silently

This goes well beyond "don't silently destroy work." If the system does something the user didn't expect or didn't want, it must be visible where the user actually is. Not in the console. Not in a log file. Not behind a menu. Right there, in their line of sight.

**The spectrum of silent harm:**
- **Nuclear:** A common keyboard shortcut silently discards changes with no undo. (The Zed Throat Fuck Rule.)
- **Pathogen:** A background process changes state and the only indication is a tiny icon the user would need to go looking for.
- **Poison:** An action succeeds but with a side effect nobody mentioned. The user finds out three steps later when something else breaks.
- **Virus:** Information the user needs is routed somewhere they'd never think to look. Console logs as a notification system. A TV for sale on the other side of alligators.

All of these are failures. The severity differs, but the principle is the same: if it matters, it's visible. If it happened, the user knows. If it failed, the user knows why and what to do about it.

**Corollaries:**
- No destructive action maps to a common shortcut without explicit, visible confirmation
- No "are you sure?" dialogs that train people to reflexively click "yes" - if you're asking, make the consequences visible in the question
- Notifications go where the user is looking, not where the system finds convenient
- Error states are visually distinct and contextual - not toasts that disappear after 3 seconds while you're looking somewhere else
- The undo tree exists because linear undo is a lie that pretends you can only go backwards in a straight line

### 5. It should feel like a good tool in your hand

Not beautiful for beauty's sake. Not minimal for minimal's sake. The goal is that using it feels solid, responsive, and unsurprising. Like a hand plane, a good drill, a fountain pen. The form serves the function so completely that you couldn't imagine them apart - they're the same thing.

When it does surprise you, it should be a nice surprise: an undo tree that lets you explore branches, multi-cursor paste that matches lines, auto-indent that does what you were already expecting. Little things that make you go "oh, that's nice" - never "what the fuck just happened."

**Performance is a feel thing, not a spec thing.** 120fps matters not because anyone counts frames, but because you feel the difference the same way you feel the difference between a mechanical keyboard and a membrane one. Sub-8ms input latency matters because typing should feel like writing with a good pen, not like pressing buttons through treacle.

**Test:** Use the thing for ten minutes. Did you think about the UI at all? If not, it's working. If you noticed it, something's wrong - either it frustrated you (bad) or it impressed you (acceptable but not the goal). The goal is transparent.

---

## Known Preferences

These are specific aesthetic leanings. They're defaults, not dogma - a project could justify departing from them. But absent a reason to deviate, this is the starting point.

### Surfaces
- Near-black foundation (`#0a0a0a` to `#121218` range)
- Glass at 70-95% opacity with 12px backdrop blur
- Glass tint should be barely perceptible - dark enough to read against, light enough to see through
- Panels float with margin from screen edges (16px typical), never docked flush
- Rounded corners (`rounded-xl` / 12px for panels, `rounded-lg` / 8px for cards)

### Borders
- Near-invisible when present: `rgba(255, 255, 255, 0.04)` to `0.08`
- Prefer differentiation through elevation (shadow + background shift) over drawn lines
- Internal separators use 1px dividers at very low opacity (`border/20`), not borders
- No boxy borders. Ever. Clean crisp edges without frames.

### Colour
- Single accent colour for interactive elements (cyan family in current projects)
- Semantic colours (success, warning, destructive) only for their semantic purpose
- Monochrome chrome, polychrome data - the content provides the colour
- Background/surface colours should be muted, burnt, tarnished, brushed - they recede

### Typography
- Clean sans-serif for UI (DM Sans, Geist Sans, system fonts - nothing that draws attention)
- Monospace for data/code (JetBrains Mono, Geist Mono)
- 14-15px body minimum for readable content
- 9-11px acceptable for dense control labels and metadata (Mission Control fader labels)
- No light/thin weights (readability concern, dyslexia consideration)
- Headers: same family, weight/size differentiation only

### Spacing
- Dense in control surfaces (Mission Control: 2-8px gaps)
- Comfortable in content areas (16-32px gaps)
- 16px margin between floating panels and viewport edges
- Mathematical scale (4-8-12-16-24-32-48-64)

### Motion
- Smooth but restrained: 200-300ms for panel transitions
- 150ms for hover states
- Spring physics for window snap (stiffness 400, damping 35)
- No staggered entrances, no decorative flourishes
- Skeleton screens for loading, never spinners

### Layout
- Canvas-first: full-screen background, everything floats above
- Sidebar(s) that collapse fully
- Bottom control bar (Mission Control pattern) for tuning/adjustment
- Tiling window manager option for multi-panel work
- Everything dismissible in ≤2 keystrokes

### Interaction
- Comprehensive keybindings with platform-appropriate display (Mac symbols)
- Common shortcuts do expected things (Cmd+Shift+N = new something, always)
- Destructive actions are never one keypress away
- Controls should be intuitive - if you have to explain how to use a slider, it's broken

---

## Anti-Patterns

Things that should never appear:

- **Console log notifications.** If it matters, show it where the user is looking.
- **Reflexive confirmation dialogs.** "Are you sure?" teaches people to click "yes."
- **Colour as decoration.** No gradient backgrounds, no colourful headers, no accent-coloured large fills.
- **Borders as structure.** No boxy frames around panels. Use shadow, spacing, and background differentiation.
- **Hidden state changes.** If a background process changes something, it's visible.
- **Thin/light font weights.** Readability trumps aesthetics.
- **Spinners.** Use skeleton screens or inline loading indicators.
- **Chrome that competes with content.** The UI is the stage, not the performer.
- **Gimmicky animations.** No bounce, no overshoot (except spring physics on window snap), no particle effects.
- **Notifications that disappear.** If a toast auto-dismisses, the information it carried better not matter. If it matters, it persists until acknowledged.

---

## Reference Projects

### Meridian (`/Users/tom/Developer/projects/deno_rust/meridian`)
- Most current implementation of these principles
- Glass: `oklch(0.16 0.01 280 / 0.85)`, blur 12px
- Accent: cyan `#22d3ee`
- Typography: DM Sans + JetBrains Mono
- Layout: floating sidebars, Mission Control, tiling windows
- Keybindings system with platform detection

### GraphSpace (`/Users/tom/Developer/projects/graphspace`)
- Earlier iteration, less evolved components
- Lower profile - things stick out less
- Mission Control nails it better than Meridian's version
- Glass: `surface/70` to `surface/95`, blur `backdrop-blur-md`
- Borders even more minimal than Meridian
- Foundation: `#0a0a0a` (darker than Meridian)

### Iridium Editor (`/Users/tom/Developer/projects/deno_rust/iridium`)
- The philosophy in its purest form: just an editor
- 120fps / sub-8ms latency target
- Undo tree, multi-cursor, smart navigation
- "It just feels good to type"
- No chrome beyond the essential (toolbar, status bar)
- PRINCIPLES.md captures the engineering philosophy

### Comparative Notes
- GraphSpace is lower profile, Meridian has more features but things "stick out" more
- Meridian has horizontal layouts where vertical should be (WIP, not intentional)
- Both share: floating panels at 16px margin, rounded-xl, glass treatment, single accent
- Iridium demonstrates the "feels like a good tool" principle most purely
