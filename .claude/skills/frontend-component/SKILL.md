---
name: frontend-component
description: Create a reusable UI component with MUI theming, TypeScript props, and proper exports
argument-hint: "<component description, e.g. 'status badge' or 'file upload card'>"
---

Create a reusable component for: **$ARGUMENTS**

## Step 1: Understand Requirements

- Determine the component's purpose, props, and variants
- Decide placement: `components/` (reusable) vs `sections/<feature>/` (feature-specific)
- Check if a similar component already exists — search `components/` first

## Step 2: Discover Existing Patterns

Before writing:

1. Find a similar component in `components/` and match its structure
2. Check the theme at `theme/theme.ts` for available palette, spacing, and typography tokens
3. Check `components/rhf/` if this is a form input component

## Step 3: Build the Component

File: `components/<component-name>.tsx` (kebab-case)

Structure:
```typescript
'use client';

import type { SxProps, Theme } from '@mui/material';
// ... imports

interface ComponentNameProps {
  // typed props
  sx?: SxProps<Theme>;
}

export default function ComponentName({ ...props }: ComponentNameProps) {
  return (/* JSX */);
}
```

Rules:
- **One component per file**, default export matching the filename (PascalCase)
- **TypeScript interface** for all props — no `any`
- **MUI `sx` prop** for styling — reference `theme.palette`, `theme.spacing`, `theme.typography`
- **No hardcoded colors** — use theme palette tokens (`primary.main`, `neutral.600`, etc.)
- **Use MUI components** for layout: `Box`, `Stack`, `Typography`, `Chip`, `Avatar`, etc.
- **Accept `sx` prop** for external style overrides when appropriate
- **Keep under 200 lines** — extract sub-components if larger
- Use `React.memo` only if profiling shows frequent unnecessary re-renders

## Step 4: Handle Variants

If the component has visual variants:
- Use a `variant` prop with a union type
- Map variants to theme-based styles
- Consider using MUI's `styled` or `tss-react` for complex variant logic

## Step 5: Verify

- Ensure all imports use path aliases
- Ensure `import type` for type-only imports
- Ensure kebab-case filename
- Run `npm run type-check` and `npm run lint`
