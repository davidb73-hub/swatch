# Quick Reference Card

This is a compact summary of your established design language. Use it during implementation for fast lookups.

**If this file is empty or doesn't reflect your current language, run the [New Project Workflow](../SKILL.md#new-project-workflow) first.**

---

## How to Use This Reference

This card is generated from your design artefacts. It summarises the essentials so you don't need to read the full style guide every session.

**Source files:**
- `design/tokens.json` - Precise values
- `design/visual-vocabulary.md` - Terminology definitions
- `design/style-guide.md` - Composition rules
- `design/aesthetic-brief.md` - Direction and intent

---

## Generating the Reference Card

After completing Paths 1-4, assemble a quick reference card following this template:

```markdown
# [Project Name] - Design Language Quick Reference

## Aesthetic Summary
[2-3 sentence summary from aesthetic brief]

## Surfaces
| Name | Treatment | Use For |
|---|---|---|
| Base | [colour/gradient] | Page background |
| Ground | [colour] | Main content area |
| Card | [colour, radius, shadow] | Content containers |
| Glass | [blur, opacity, border] | Navigation, overlays |

## Colour Palette
| Role | Value | Tailwind | Use For |
|---|---|---|---|
| Base bg | [hex] | bg-base-background | Page background |
| Accent | [hex] | text-accent-primary | Interactive elements |
| Text primary | [hex] | text-primary | Body content |
| Text secondary | [hex] | text-secondary | Labels, captions |
| Border | [rgba] | border-default | Dividers, edges |

## Type Scale
| Role | Class | When |
|---|---|---|
| Display | text-4xl font-semibold | Hero/page title |
| H1 | text-2xl font-semibold | Section title |
| H2 | text-xl font-semibold | Subsection title |
| Body | text-base | Default content |
| Caption | text-sm text-secondary | Metadata, labels |
| Code | font-mono text-sm | Data, identifiers |

## Spacing
| Use | Token | Value |
|---|---|---|
| Section gap | spacing-12 | 48px |
| Subsection gap | spacing-8 | 32px |
| Item gap | spacing-4 | 16px |
| Card padding | spacing-6 | 24px |
| Inline gap | spacing-2 | 8px |

## Interactive States
| State | Treatment |
|---|---|
| Hover | [description] |
| Focus | [description] |
| Active | [description] |
| Selected | [description] |
| Disabled | [description] |

## Glass Recipe
```css
/* Standard glass panel */
backdrop-blur: [blur token];
background: rgba([tint], [opacity token]);
border: 1px solid rgba(255, 255, 255, [border-opacity token]);
```

## Key Rules
1. [Most important rule from style guide]
2. [Second most important rule]
3. [Third most important rule]

## Don't Forget
- [ ] All colours from tokens, no arbitrary hex values
- [ ] All spacing from scale, no arbitrary px values
- [ ] Glass only for [specified elements]
- [ ] Accent only for interactive elements
- [ ] Check contrast ratios on glass surfaces
```

---

## Keeping the Card Current

Update this card whenever you update tokens or the style guide. It should always reflect the latest state of your design language.
