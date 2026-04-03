---
description: General TypeScript and code style rules for the COSMONYX frontend
globs: "**/*.{ts,tsx}"
---

# Code Style Rules

## TypeScript

- Use `import type { X }` for type-only imports — never mix value and type imports.
- Prefer `interface` over `type` for object shapes. Use `type` for unions, intersections, and mapped types.
- No `any` — use `unknown` and narrow, or define a proper type. For RTK Query error catches, `catch (err: any)` is acceptable only when immediately extracting `err?.data?.message`.
- No non-null assertions (`!`) unless there is a guaranteed runtime check immediately above.
- Prefer `const` over `let`. Never use `var`.

## Naming

- **Files:** kebab-case (`user-profile.tsx`, `auth-api.ts`) — enforced by `eslint-plugin-unicorn`
- **Components:** PascalCase (`UserProfile`, `AuthGuard`)
- **Hooks:** camelCase with `use` prefix (`useAuth`, `useToggle`)
- **Constants:** UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_RETRIES`)
- **Types/Interfaces:** PascalCase with descriptive names (`UserResponse`, `LoginPayload`)
- **RTK Query hooks:** follow auto-generated naming — `useGetXQuery`, `useXMutation`

## Imports

**Order:**
1. React / Next.js
2. Third-party libraries (MUI, Redux, TanStack, yup, etc.)
3. Path-aliased internal imports (`@components/`, `@services/`, `@sections/`, etc.)
4. Type imports last (with `import type`)

**Rules:**
- Always use path aliases — never relative `../../` imports when an alias exists
- Available aliases: `@root`, `@store`, `@components`, `@services`, `@sections`, `@hooks`, `@utils`, `@layouts`, `@guards`, `@hoc`, `@assets`, `@theme`, `@types`

## MUI & Styling

- Use `sx` prop for one-off styles, `tss-react` `makeStyles` for reusable/complex styles
- Reference theme tokens: `theme.palette.*`, `theme.spacing()`, `theme.typography.*` — no hardcoded hex colors or pixel values for spacing
- Use custom typography variants: sizes (`2xl`, `xl`, `lg`, `md`, `sm`, `xs`) × weights (default, `Medium`, `Bold`)
- Use custom button variants: `soft`, `secondary`, `secondarySoft`, `secondaryOutlined`, `error`, `errorSoft`, `errorOutlined`, `commonWhite`
- Use project breakpoints: `xxs | xs | sm | md | lg | xl | xxl`
- Use MUI layout components (`Stack`, `Box`, `Grid`) — no raw divs with flexbox

## General

- No `console.log` in committed code — remove before commit.
- Keep components under 200 lines. Extract logic into hooks or sub-components.
- Prefer early returns to reduce nesting.
- One default export per file, matching the filename in PascalCase.
