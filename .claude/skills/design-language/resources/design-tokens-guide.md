# Design Tokens Guide

This resource helps you translate your visual vocabulary into precise, machine-readable values using the W3C Design Tokens Community Group (DTCG) format.

**Output:** A `tokens.json` file saved to `design/tokens.json`.

---

## What Design Tokens Are

A design token is a named value that represents a visual design decision:

```json
{
  "color": {
    "accent": {
      "primary": {
        "$type": "color",
        "$value": "#6366f1",
        "$description": "Primary interactive colour - buttons, links, active states"
      }
    }
  }
}
```

Tokens are the single source of truth. When you change `color.accent.primary`, every button, link, and active state updates. No hunting through CSS files.

---

## W3C DTCG Format

The standard uses `$`-prefixed properties:

| Property | Required | Purpose |
|---|---|---|
| `$type` | Yes (at token or group level) | What kind of value: `color`, `dimension`, `duration`, `fontFamily`, etc. |
| `$value` | Yes | The actual value |
| `$description` | No | Human-readable explanation |
| `$extensions` | No | Tool-specific metadata |

**Nesting creates the token path.** `color.accent.primary` is accessed as `color` > `accent` > `primary` in the JSON tree.

---

## Token Categories

Work through each category. Map every concept from your visual vocabulary to a concrete value.

### 1. Colour Tokens

Start with your colour roles from the vocabulary, then assign values.

```json
{
  "color": {
    "$type": "color",
    "base": {
      "background": {
        "$value": "#0f172a",
        "$description": "Page background - slate-900"
      },
      "foreground": {
        "$value": "#f1f5f9",
        "$description": "Primary text on dark background - slate-100"
      }
    },
    "surface": {
      "default": {
        "$value": "#1e293b",
        "$description": "Card/panel background - slate-800"
      },
      "elevated": {
        "$value": "#334155",
        "$description": "Elevated surface background - slate-700"
      }
    },
    "accent": {
      "primary": {
        "$value": "#6366f1",
        "$description": "Primary interactive - indigo-500"
      },
      "primary-hover": {
        "$value": "#818cf8",
        "$description": "Primary interactive hover - indigo-400"
      },
      "subtle": {
        "$value": "rgba(99, 102, 241, 0.15)",
        "$description": "Accent background tint for selected states"
      }
    },
    "text": {
      "primary": {
        "$value": "#f1f5f9",
        "$description": "Main body text - slate-100"
      },
      "secondary": {
        "$value": "#94a3b8",
        "$description": "Labels, captions, metadata - slate-400"
      },
      "muted": {
        "$value": "#64748b",
        "$description": "Placeholders, disabled - slate-500"
      }
    },
    "border": {
      "default": {
        "$value": "rgba(255, 255, 255, 0.08)",
        "$description": "Standard divider/card border"
      },
      "strong": {
        "$value": "rgba(255, 255, 255, 0.15)",
        "$description": "Emphasised border - glass edges, focus rings"
      }
    },
    "semantic": {
      "success": { "$value": "#22c55e" },
      "warning": { "$value": "#f59e0b" },
      "destructive": { "$value": "#ef4444" },
      "info": { "$value": "#3b82f6" }
    }
  }
}
```

**Conversation prompts:**
- Look at these values on screen. Do they feel right?
- Is the accent colour vibrant enough? Too vibrant?
- Is the text contrast comfortable for reading?
- Do the semantic colours need to be this saturated, or more muted?

### 2. Surface Tokens

Define the properties of each surface type.

```json
{
  "surface": {
    "glass": {
      "blur": {
        "$type": "dimension",
        "$value": "24px",
        "$description": "Backdrop blur for glass surfaces"
      },
      "opacity": {
        "$type": "number",
        "$value": 0.12,
        "$description": "Background opacity for glass panels"
      },
      "border-opacity": {
        "$type": "number",
        "$value": 0.15,
        "$description": "Border opacity for glass edges"
      },
      "tint": {
        "$type": "color",
        "$value": "#ffffff",
        "$description": "Glass tint colour (applied at glass.opacity)"
      }
    },
    "card": {
      "radius": {
        "$type": "dimension",
        "$value": "12px",
        "$description": "Border radius for cards"
      },
      "padding": {
        "$type": "dimension",
        "$value": "24px",
        "$description": "Internal padding for cards"
      }
    },
    "panel": {
      "width": {
        "$type": "dimension",
        "$value": "260px",
        "$description": "Default sidebar/panel width"
      }
    }
  }
}
```

### 3. Spacing Tokens

A mathematical scale keeps spacing consistent.

```json
{
  "spacing": {
    "$type": "dimension",
    "0": { "$value": "0px" },
    "1": { "$value": "4px", "$description": "Tight inline - icon/label gap" },
    "2": { "$value": "8px", "$description": "Compact - related items" },
    "3": { "$value": "12px", "$description": "Default inline - form fields" },
    "4": { "$value": "16px", "$description": "Standard - card padding, list items" },
    "5": { "$value": "20px" },
    "6": { "$value": "24px", "$description": "Comfortable - section padding" },
    "8": { "$value": "32px", "$description": "Generous - section gaps" },
    "10": { "$value": "40px" },
    "12": { "$value": "48px", "$description": "Section breaks" },
    "16": { "$value": "64px", "$description": "Major section breaks" },
    "20": { "$value": "80px" }
  }
}
```

**Conversation prompts:**
- Does the jump from 4px to 8px to 12px feel right, or do you need more granularity?
- What's the default gap between items in a list or grid?
- How much breathing room should cards have internally?

### 4. Typography Tokens

```json
{
  "font": {
    "family": {
      "$type": "fontFamily",
      "sans": { "$value": ["Geist Sans", "system-ui", "sans-serif"] },
      "mono": { "$value": ["Geist Mono", "ui-monospace", "monospace"] }
    },
    "size": {
      "$type": "dimension",
      "xs": { "$value": "12px" },
      "sm": { "$value": "13px" },
      "base": { "$value": "15px", "$description": "Default body text" },
      "lg": { "$value": "18px" },
      "xl": { "$value": "20px" },
      "2xl": { "$value": "24px" },
      "3xl": { "$value": "30px" },
      "4xl": { "$value": "36px" }
    },
    "weight": {
      "$type": "number",
      "regular": { "$value": 400 },
      "medium": { "$value": 500 },
      "semibold": { "$value": 600 }
    },
    "line-height": {
      "$type": "number",
      "tight": { "$value": 1.2, "$description": "Headings" },
      "normal": { "$value": 1.5, "$description": "Body text" },
      "relaxed": { "$value": 1.7, "$description": "Long-form reading" }
    }
  }
}
```

### 5. Shadow Tokens

```json
{
  "shadow": {
    "$type": "shadow",
    "sm": {
      "$value": {
        "offsetX": "0px",
        "offsetY": "1px",
        "blur": "2px",
        "spread": "0px",
        "color": "rgba(0, 0, 0, 0.3)"
      }
    },
    "md": {
      "$value": {
        "offsetX": "0px",
        "offsetY": "4px",
        "blur": "12px",
        "spread": "-2px",
        "color": "rgba(0, 0, 0, 0.4)"
      }
    },
    "lg": {
      "$value": {
        "offsetX": "0px",
        "offsetY": "8px",
        "blur": "24px",
        "spread": "-4px",
        "color": "rgba(0, 0, 0, 0.5)"
      }
    },
    "glass": {
      "$value": {
        "offsetX": "0px",
        "offsetY": "8px",
        "blur": "32px",
        "spread": "0px",
        "color": "rgba(0, 0, 0, 0.3)"
      },
      "$description": "Shadow for glass/elevated panels"
    }
  }
}
```

### 6. Motion Tokens

```json
{
  "motion": {
    "duration": {
      "$type": "duration",
      "instant": { "$value": "0ms", "$description": "No animation" },
      "fast": { "$value": "100ms", "$description": "Hover states, micro-feedback" },
      "normal": { "$value": "200ms", "$description": "Standard transitions" },
      "slow": { "$value": "300ms", "$description": "Panel expand/collapse" },
      "deliberate": { "$value": "500ms", "$description": "Major layout shifts" }
    },
    "easing": {
      "$type": "cubicBezier",
      "default": { "$value": [0.4, 0, 0.2, 1], "$description": "Standard ease-out" },
      "enter": { "$value": [0, 0, 0.2, 1], "$description": "Elements entering" },
      "exit": { "$value": [0.4, 0, 1, 1], "$description": "Elements leaving" }
    }
  }
}
```

### 7. Radius Tokens

```json
{
  "radius": {
    "$type": "dimension",
    "none": { "$value": "0px" },
    "sm": { "$value": "4px", "$description": "Badges, small inputs" },
    "md": { "$value": "8px", "$description": "Buttons, inputs" },
    "lg": { "$value": "12px", "$description": "Cards, panels" },
    "xl": { "$value": "16px", "$description": "Large cards, modals" },
    "full": { "$value": "9999px", "$description": "Pills, avatars" }
  }
}
```

---

## Integrating with Tailwind v4

Tokens map directly to Tailwind's `@theme` directive:

```css
@import "tailwindcss";

@theme {
  /* From tokens.json - colour */
  --color-base-background: #0f172a;
  --color-base-foreground: #f1f5f9;
  --color-surface-default: #1e293b;
  --color-accent-primary: #6366f1;

  /* From tokens.json - surface */
  --backdrop-blur-glass: 24px;

  /* From tokens.json - spacing */
  --spacing-section: 48px;

  /* From tokens.json - radius */
  --radius-card: 12px;

  /* From tokens.json - shadow */
  --shadow-glass: 0 8px 32px rgba(0, 0, 0, 0.3);
}
```

This gives you utilities like `bg-base-background`, `blur-glass`, `rounded-card`, `shadow-glass`.

---

## Validation Checklist

Before finalising tokens, verify:

- [ ] Every colour role from the vocabulary has a token
- [ ] Every surface type has its properties tokenised
- [ ] Spacing scale covers all needed distances
- [ ] Typography covers all roles (display through caption)
- [ ] Shadows exist for all elevation levels
- [ ] Motion covers enter, exit, transition, and hover timing
- [ ] Radius covers all surface types
- [ ] All tokens have `$type` and `$value`
- [ ] Key tokens have `$description` for future reference
- [ ] Contrast ratios meet WCAG AA (4.5:1 for body text, 3:1 for large text)

---

## Process

1. Start from the aesthetic brief and visual vocabulary
2. Propose values for each category
3. Review together - adjust until they feel right
4. Compile into a single `design/tokens.json`
5. Optionally generate the Tailwind `@theme` block

The tokens file is a living document. It will evolve as you implement and discover what works in practice.
