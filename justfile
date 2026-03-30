# First-time setup: install everything and set up git hooks
setup:
    bun install
    prek install
    @echo "\nAll set! Run 'just dev' to start."

# Start dev server
dev:
    bun dev

# Type-check and build
build:
    bun run build

# Run all checks (lint, format, types, unused code)
check:
    bun run check
    bun run knip

# Auto-fix lint and formatting issues
fix:
    bun run check:fix

# Format all files
format:
    bun run format

# Check for unused code and dependencies
knip:
    bun run knip

# Remove build artifacts
clean:
    rm -rf dist node_modules/.tmp
