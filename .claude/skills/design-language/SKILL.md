---
name: design-language
description: Use when establishing, refining, or referencing a shared visual language for frontend design. Invoke when starting a new UI project, defining design tokens, building a style guide, mood-boarding, articulating aesthetic preferences, or when user mentions visual language, design system, style guide, look and feel, aesthetic, glassmorphism, design tokens, or wants to establish shared understanding of a frontend's visual direction before implementation begins.
---

# Design Language

## Table of Contents

- [Read This First](#read-this-first)
- [How to Use This Skill](#how-to-use-this-skill)
- [Workflows](#workflows)
  - [New Project Workflow](#new-project-workflow)
  - [Refinement Workflow](#refinement-workflow)
  - [Quick Reference Workflow](#quick-reference-workflow)
- [Path Selection Menu](#path-selection-menu)
  - [Path 1: Discover Your Aesthetic](#path-1-discover-your-aesthetic)
  - [Path 2: Build Visual Vocabulary](#path-2-build-visual-vocabulary)
  - [Path 3: Define Design Tokens](#path-3-define-design-tokens)
  - [Path 4: Create Style Guide](#path-4-create-style-guide)
  - [Path 5: Validate and Refine](#path-5-validate-and-refine)
  - [Path 6: Quick Reference](#path-6-quick-reference)
  - [Path 7: Exit](#path-7-exit)

---

## Read This First

### Baseline: Tom's Design DNA

**Before doing anything else, read [Tom's Design DNA](resources/toms-design-dna.md).** It captures the design philosophy, known preferences, anti-patterns, and reference projects that form the foundation of all frontend work. Every project starts from this baseline unless there's a specific reason to depart.

The five tenets:
1. **Colour adds, never distracts** - Chrome is muted; content provides the colour
2. **Controls exist to be dismissed** - Every control surface has a collapsed/hidden state
3. **Glass is a window, not a decoration** - Translucency serves spatial awareness, not aesthetics
4. **Nothing unwanted happens silently** - If it matters, it's visible where the user is looking
5. **It should feel like a good tool in your hand** - Solid, responsive, unsurprising, occasionally delightful

### What This Skill Does

This skill helps you **define and document a visual language** for a specific project, building on the baseline DNA. It bridges the gap between "I know what I like" and "here's a precise specification any developer or AI can implement consistently."

**Core principle:** Great frontends start with shared understanding, not shared code.

### The Problem It Solves

The DNA document captures the philosophy. But each project needs its own specific tokens, vocabulary, and composition rules. That's what this skill produces:

1. **Visual vocabulary document** - agreed terminology for surfaces, depth, motion, spatial model
2. **Design tokens file** - precise values in W3C-standard JSON (colors, spacing, typography, blur, shadows, radii)
3. **Style guide** - how tokens combine into patterns, with do/don't examples and layout rules
4. **Component intent map** - what each major UI element should feel like, before any code

These artefacts live in your repo. Every future implementation session reads them.

### When to Use This Skill

**Use this skill when:**
- Starting a new frontend project and want to establish visual direction
- You can describe what you like but struggle to make it precise
- You want consistent visual language across multiple implementation sessions
- You're refining an existing style guide based on what's working or not
- You need to onboard a new collaborator (human or AI) to your aesthetic

**Do NOT use for:**
- Writing React components (use `frontend-design` after this skill produces its artefacts)
- Evaluating cognitive effectiveness of a design (use `cognitive-design`)
- Building D3 visualizations (use `d3-visualization`)
- Technical architecture decisions (framework choice, state management)

### How This Skill Works

This is a **collaborative conversation tool**. Unlike implementation skills, this one is designed to draw out your preferences through structured dialogue, translate fuzzy impressions into precise specifications, and produce reference documents.

The process is iterative. You don't need to know everything upfront. Each path builds on prior work.

**After completing any path, return to the menu to select another or exit.**

---

## How to Use This Skill

### Prerequisites

- A project or product you're building a frontend for
- Some sense of what you like (even if you can't articulate it precisely yet)
- Reference sites, screenshots, or descriptions of appealing UIs (helpful but not required)

### What This Skill Produces

| Artefact | Format | Location |
|---|---|---|
| Visual vocabulary | Markdown | `design/visual-vocabulary.md` |
| Design tokens | JSON (W3C DTCG) | `design/tokens.json` |
| Style guide | Markdown | `design/style-guide.md` |
| Component intent map | Markdown | `design/component-intents.md` |

These paths are cumulative. Discovery (Path 1) informs Vocabulary (Path 2), which informs Tokens (Path 3), which informs the Style Guide (Path 4). But you can enter at any point if you already have prior work.

### Collaborative Nature

I'll guide you through structured conversations by:
- Asking you to react to concrete examples and contrasts
- Proposing vocabulary and checking if it matches your mental model
- Showing you token values and asking if they feel right
- Never assuming - always confirming before codifying

You bring taste and intent; I provide structure and precision.

---

## Workflows

### New Project Workflow

**Use when:** Starting fresh, no existing style guide or design tokens

**Copy this checklist and track your progress:**

```
New Design Language Progress:
- [ ] Step 1: Discover aesthetic direction (Path 1)
- [ ] Step 2: Establish visual vocabulary (Path 2)
- [ ] Step 3: Define design tokens (Path 3)
- [ ] Step 4: Assemble style guide (Path 4)
- [ ] Step 5: Validate with component scenarios (Path 5)
```

**Step 1: Discover aesthetic direction**

Start with [Discover Your Aesthetic](resources/aesthetic-discovery.md). Through guided conversation, we'll identify your preferences across surface treatment, colour temperature, spatial model, typography voice, motion personality, and information density. Produces a short "aesthetic brief" - a north star for all subsequent decisions.

**Step 2: Establish visual vocabulary**

Use [Visual Vocabulary](resources/visual-vocabulary.md) to agree on precise terminology. When you say "glass panel" and I say "glass panel", we need to mean exactly the same thing: what blur radius, what opacity, what border treatment, what happens at the edges. This step produces the vocabulary document.

**Step 3: Define design tokens**

Use [Design Tokens Guide](resources/design-tokens-guide.md) to translate vocabulary into numbers. Every visual concept gets a token: `surface.glass.blur`, `color.accent.primary`, `spacing.content.gutter`. Tokens are in W3C DTCG format so they work with Style Dictionary, Tailwind, or any build pipeline.

**Step 4: Assemble style guide**

Use [Style Guide Template](resources/style-guide-template.md) to combine tokens into composition rules. How do glass panels sit inside sidebar layouts? What's the spacing rhythm between content cards? When does an accent colour appear? The style guide answers these questions with do/don't guidance.

**Step 5: Validate with component scenarios**

Use [Validation Patterns](resources/validation-patterns.md) to test your design language against real UI scenarios. We'll walk through key components (navigation, data display, forms, empty states, loading) and check that the language produces consistent, appealing results.

---

### Refinement Workflow

**Use when:** You have an existing style guide or design tokens and want to improve them

**Copy this checklist and track your progress:**

```
Refinement Progress:
- [ ] Step 1: Review what's working and what's not
- [ ] Step 2: Identify specific adjustments
- [ ] Step 3: Update tokens and vocabulary
- [ ] Step 4: Re-validate against component scenarios
```

**Step 1: Review current state**

Load your existing design artefacts (`design/tokens.json`, `design/style-guide.md`) and discuss what feels right and what doesn't. Show me screenshots of implementations you're happy with and ones that miss the mark.

**Step 2: Identify adjustments**

Pinpoint specific areas: "the glass effect is too subtle", "spacing feels cramped on mobile", "the accent colour doesn't pop enough." We'll map these to specific tokens or vocabulary terms.

**Step 3: Update artefacts**

Modify tokens, vocabulary, or style guide rules based on the adjustments. Every change is deliberate and documented.

**Step 4: Re-validate**

Walk through component scenarios again with the updated language. Confirm the changes produce the desired effect.

---

### Quick Reference Workflow

**Use when:** You need to check a specific token value, vocabulary term, or style rule during implementation

**Go directly to [Quick Reference](resources/quick-reference-card.md)** for a summary card of your established design language. If no design language has been established yet, start with the New Project Workflow instead.

---

## Path Selection Menu

**Choose your path based on current need:**

### Path 1: Discover Your Aesthetic

**Choose this when:** You're starting fresh and want to surface and articulate your visual preferences through structured conversation.

**What you'll get:** An "aesthetic brief" - a short document capturing your direction across six dimensions: surface treatment, colour temperature, spatial model, typography voice, motion personality, and information density.

**Time:** 30-60 minutes (this is a conversation, not a lecture)

**[Go to Aesthetic Discovery](resources/aesthetic-discovery.md)**

---

### Path 2: Build Visual Vocabulary

**Choose this when:** You have a sense of direction (from Path 1 or your own instincts) and want to establish precise, shared terminology for visual concepts.

**What you'll get:** A vocabulary document defining every visual concept in your language: what a "surface" is, what "depth" means, how "layers" stack, what "glass" entails, how "motion" behaves.

**Time:** 30-45 minutes

**[Go to Visual Vocabulary](resources/visual-vocabulary.md)**

---

### Path 3: Define Design Tokens

**Choose this when:** You have vocabulary (from Path 2) and want to assign precise values: hex colours, pixel measurements, timing curves, blur radii.

**What you'll get:** A `tokens.json` file in W3C DTCG format, ready for Style Dictionary or direct Tailwind `@theme` integration. Plus a walkthrough of each token category.

**Time:** 45-60 minutes

**[Go to Design Tokens Guide](resources/design-tokens-guide.md)**

---

### Path 4: Create Style Guide

**Choose this when:** You have tokens (from Path 3) and want to document how they combine into composition rules, layout patterns, and do/don't guidance.

**What you'll get:** A style guide document covering layout grid, component composition, colour application rules, typography hierarchy, spacing rhythm, and surface layering.

**Time:** 45-60 minutes

**[Go to Style Guide Template](resources/style-guide-template.md)**

---

### Path 5: Validate and Refine

**Choose this when:** You have a style guide and want to stress-test it against real component scenarios to check for gaps or inconsistencies.

**What you'll get:** A walkthrough of key UI patterns (navigation, data tables, forms, empty states, modals, loading) using your design language, with notes on what works and what needs adjustment.

**Time:** 30-45 minutes

**[Go to Validation Patterns](resources/validation-patterns.md)**

---

### Path 6: Quick Reference

**Choose this when:** Your design language is established and you need a compact summary during implementation.

**What you'll get:** A single-page reference card with your token values, vocabulary terms, and key composition rules.

**Time:** 2-5 minutes (reference lookup)

**[Go to Quick Reference Card](resources/quick-reference-card.md)**

---

### Path 7: Exit

**Choose this when:** You've completed your design language work for this session.

**Before you exit:**
- Have you produced or updated the artefacts you needed?
- Are the artefact files saved to `design/` in your project?
- Is there anything you want to revisit next session?

**Your design language artefacts are your shared understanding. Any future implementation session should load them as context.**
