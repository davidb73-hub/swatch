# Swatch

A collaborative style guide and design token playground. The idea is for each contributor to put together their design ideas on a branch, then bring them together and harmonize into a shared visual language.

## Prerequisites

You'll need the following installed on your machine before getting started:

### Bun

JavaScript runtime, package manager, and bundler.

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

### prek

Rust-based git hooks manager. Runs code quality checks automatically before each commit.

```bash
# macOS (Homebrew)
brew install prek

# or via Cargo (if you have Rust installed)
cargo install --locked prek

# or via npm/bun
bun add -g @j178/prek
```

### just

Command runner (like make, but better). Used for project tasks.

```bash
# macOS (Homebrew)
brew install just

# or via Cargo
cargo install just
```

## Getting Started

```bash
# Clone the repo
git clone <repo-url>
cd swatch

# One-command setup (installs deps + git hooks)
just setup

# Start the dev server
just dev
```

## Workflow

**Do not commit directly to `main`.** The main branch is the shared foundation.

1. Create a branch for your swatch ideas:
   ```bash
   git checkout -b swatch/your-name
   ```

2. Build out your design — experiment with tokens, colors, typography, components, layouts. The `src/index.css` file has all the design tokens. Modify them, add components, build pages — whatever expresses your vision.

3. Commit and push your branch:
   ```bash
   git add .
   git commit -m "my swatch ideas"
   git push -u origin swatch/your-name
   ```

4. Once we've both pushed our branches, we'll review each other's work and harmonize the ideas into a unified style guide on `main`.

## What's Set Up

### Stack

| Tool | Purpose |
|------|---------|
| [Bun](https://bun.sh) | Runtime, package manager, bundler |
| [Vite](https://vite.dev) | Dev server and build tool |
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type-safe JavaScript (strict mode via [@total-typescript/tsconfig](https://github.com/total-typescript/tsconfig)) |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS with design tokens |
| [Biome](https://biomejs.dev) | Linting and formatting (replaces ESLint + Prettier) |
| [knip](https://knip.dev) | Detects unused files, dependencies, and exports |
| [prek](https://github.com/j178/prek) | Git hooks — runs Biome + type-checking before each commit |

### Component Libraries

Components can be pulled in on demand from any of these registries:

| Library | Install command |
|---------|----------------|
| [shadcn/ui](https://ui.shadcn.com) | `bunx shadcn@latest add button` |
| [cult-ui](https://cult-ui.com) | `bunx shadcn@latest add @cult-ui/component-name` |
| [motion-primitives](https://motion-primitives.com) | `bunx motion-primitives@latest add component-name` |

All three share the same design token convention, so they work together seamlessly.

### Design Tokens

Design tokens live in `src/index.css` as CSS custom properties. These define the visual language — colors, spacing, typography, border radii. They're wired into Tailwind so you use them as utility classes (e.g. `bg-primary`, `text-muted-foreground`, `rounded-lg`).

The token system supports light and dark themes. Light mode tokens are in `:root`, dark mode in `.dark`.

### Key Files

| File | What it does |
|------|-------------|
| `src/index.css` | Design tokens and Tailwind theme |
| `src/App.tsx` | Main application component |
| `src/components/ui/` | UI components (shadcn/cult-ui land here) |
| `src/lib/utils.ts` | `cn()` utility for merging Tailwind classes |
| `components.json` | shadcn/ui configuration and registry setup |
| `biome.json` | Biome linting and formatting config |
| `knip.json` | Unused code detection config |
| `.pre-commit-config.yaml` | Git hook definitions for prek |
| `.claude/settings.json` | Claude Code settings for Meridian integration — safe to delete if you're not using Meridian |

## Scripts

```bash
bun dev          # Start dev server
bun run build    # Type-check and build for production
bun run preview  # Preview production build
bun run check    # Run Biome linting + format check
bun run check:fix # Auto-fix Biome issues
bun run format   # Format all files
bun run knip     # Check for unused code/dependencies
```

## Adding Components

Browse components at [ui.shadcn.com](https://ui.shadcn.com), [cult-ui.com](https://cult-ui.com), or [motion-primitives.com](https://motion-primitives.com), then install what you need:

```bash
# shadcn/ui
bunx shadcn@latest add card
bunx shadcn@latest add input
bunx shadcn@latest add dialog

# cult-ui
bunx shadcn@latest add @cult-ui/texture-button

# motion-primitives
bunx motion-primitives@latest add text-effect
```

Components are copied into your project (not installed as packages), so you own and can modify them freely.
