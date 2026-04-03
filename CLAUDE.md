# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev          # Dev server on port 3000
npm run build        # Production build
npm run start        # Start production server
npm run type-check   # TypeScript type checking (no emit)
npm run lint         # ESLint
npm run format       # Prettier format
npm run format:check # Prettier check only
```

No test framework is configured in this project.

## Architecture

**Stack:** Next.js 15 (App Router) + React 18 + TypeScript + Material-UI v6 + Redux Toolkit + RTK Query

### Routing

Uses Next.js App Router with route groups:
- `app/(app)/` — Protected routes (dashboard, accounts, transactions, etc.). Wrapped in `AuthGuard` + `DashboardLayout`.
- `app/(auth)/` — Guest-only routes (login, signup, password reset). Wrapped in `GuestGuard`.
- Root `/` redirects permanently to `/login` (configured in `next.config.ts`).
- All route path constants are defined in `path.ts`.

### State Management

- **Redux store** (`store/index.ts`): Configured with Redux Persist. Only `auth` slice is persisted.
- **Auth slice** (`slices/auth/`): Manages `isAuthenticated`, tokens, `user`, `requires2FA`. Logout clears all state except "rememberMe" in localStorage.
- **RTK Query** (`services/base-api.ts`): Base API auto-injects Bearer token from Redux store. Cache invalidation uses ~28 tag types defined in `services/tags.ts`.

### API Layer

- `services/base-api.ts` — RTK Query base with auth token injection
- `services/auth-api.tsx` — Auth endpoints (login, signup, 2FA, refresh, etc.)
- `services/app/` — Feature-specific API definitions (accounts, beneficiaries, transactions, mass-payout, etc.)
- API base URL comes from `config.ts` which reads `NEXT_PUBLIC_API_URL`

### Auth Flow

1. Login via RTK Query mutation → tokens stored in localStorage (keepLoggedIn) or sessionStorage
2. `AuthInitializer` HOC (`hoc/with-auth-initializer.tsx`) validates session on app init via refresh token
3. Route guards: `AuthGuard` (redirects to login), `GuestGuard` (redirects to dashboard), `PermissionPageGuard` (checks `user.userPermissions`), `SumsubVerificationGuard` (KYC/KYB check)

### Component Organization

- `components/` — Reusable UI components (buttons, cards, tables, form fields, modals, etc.)
- `components/rhf/` — React Hook Form wrapper components
- `sections/` — Feature-specific page sections (organized by route)
- `layouts/` — Root layout (providers/theme), dashboard layout (sidebar/header), auth layout

### Theme

- MUI theme in `theme/theme.ts` with custom breakpoints (xxs through xxl), extended palette (neutral, tertiary, grayscale), and custom typography variants
- Font: Outfit (Google Font)
- Emotion CSS-in-JS via `tss-react` + `@emotion`

## Path Aliases (tsconfig)

- `@root/*` → root
- `@store/*` → `./store`
- `@components/*` → `./components`
- `@services/*` → `./services`
- `@sections/*` → `./sections`
- `@hooks/*` → `./hooks`
- `@utils/*` → `./utils`
- `@layouts/*` → `./layouts`
- `@guards/*` → `./guards`
- `@hoc/*` → `./hoc`
- `@assets/*` → `./assets`
- `@theme/*` → `./theme`
- `@types/*` → `./types`

## Code Conventions

- **File naming:** kebab-case enforced by ESLint unicorn plugin
- **Imports:** Use `@typescript-eslint/consistent-type-imports` (type-only imports with `import type`)
- **Forms:** React Hook Form with yup validation via `@hookform/resolvers`
- **Tables:** `@tanstack/react-table` with custom wrapper components in `components/custom-table/`
- **Notifications:** `react-hot-toast` and `notistack`
- **KYC/KYB:** Sumsub SDK integration (`@sumsub/websdk-react`)
