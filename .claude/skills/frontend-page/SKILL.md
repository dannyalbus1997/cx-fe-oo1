---
name: frontend-page
description: Scaffold a new page with App Router route, section component, layout integration, and route guards
argument-hint: "<page description, e.g. 'settings page' or 'transaction details page'>"
---

Scaffold a new page for: **$ARGUMENTS**

## Step 1: Understand Requirements

- Determine the route path and whether it's protected (app group) or guest (auth group)
- Identify if it needs specific guards: `AuthGuard`, `PermissionPageGuard`, `SumsubVerificationGuard`
- Check `path.ts` for existing route constants and naming patterns

## Step 2: Discover Existing Patterns

Before writing anything:

1. Read `path.ts` to understand route constant naming
2. Read an existing page in `app/(app)/` to match the thin-wrapper pattern
3. Read the corresponding section in `sections/` to see component structure
4. Check `layouts/dashboard/` for sidebar nav config if the page needs a menu entry

## Step 3: Define the Route

Add the route constant to `path.ts` following existing patterns:
```typescript
export const PATH_PAGE = {
  featureName: '/feature-name',
};
```

## Step 4: Create the Page File

Create `app/(app)/<route>/page.tsx` as a thin wrapper:

- Add `'use client'` only if needed (prefer server components)
- Import and render the section component
- Keep the page file minimal — all logic lives in `sections/`

## Step 5: Create the Section

Create `sections/<feature>/` with:
```
sections/<feature>/
  ├── index.tsx              # Main section component
  ├── <sub-component>.tsx    # Sub-components as needed
  └── types.ts               # Types (if needed)
```

Rules:
- Use MUI layout components (`Stack`, `Box`, `Grid`, `Container`)
- Access theme tokens via `sx` prop — no hardcoded colors
- Use `Typography` with project typography variants
- If the page displays data, use RTK Query hooks for fetching
- If the page has a table, use `@components/custom-table`
- If the page has forms, use the RHF wrappers from `@components/rhf`

## Step 6: Wire Up Navigation (if needed)

- Add sidebar entry in the dashboard layout nav config
- Add any required permission checks

## Step 7: Verify

- Ensure all imports use path aliases
- Ensure `import type` for type-only imports
- Ensure kebab-case file names
- Run `npm run type-check` and `npm run lint`
