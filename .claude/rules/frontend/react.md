---
description: React, Next.js, and MUI patterns for the COSMONYX frontend
globs: "**/*.{tsx,jsx}"
---

# React & Next.js Rules

## Components

- Use functional components only — no class components.
- Colocate component, types, and styles in the same file unless the file exceeds 200 lines.
- Export one component per file as the default export matching the filename.
- Memoize with `React.memo` only when profiling shows a need — no premature optimization.

## Hooks

- Custom hooks go in `hooks/` and must start with `use`.
- Never call hooks conditionally or inside loops.
- Use `useMemo` / `useCallback` only when passing values to memoized children or for expensive computations — not by default.

## State Management

- **Local UI state** (modals, toggles, form input): `useState` or `useReducer`.
- **Server/API state**: RTK Query — never duplicate API data into local state.
- **Global app state** (auth, settings): Redux store via typed `useSelector` / `useDispatch` from `@store`.
- Do not create new Redux slices without discussion — prefer RTK Query cache for server data.
- Only the `auth` slice is persisted via redux-persist. Do not add more slices to the persist whitelist without explicit need.

## Forms

- Always use React Hook Form (`useForm`) with `FormProvider` and `@hookform/resolvers/yup`.
- Use existing `components/rhf/` wrappers — available components include:
  - `RHFTextField`, `RHFSelect`, `RHFCheckbox`, `RHFRadioGroup`
  - `RHFDatePicker`, `RHFTimePicker`, `RHFDateRangePicker`
  - `RHFSearchableSelect`, `RHFSearchableSelectAsync`, `RHFSearchableSelectAsyncMultiple`
  - `RHFFilesUpload`, `RHFTextEditor`, `RHFSignaturePad`
- Never use raw MUI inputs in forms — always go through RHF wrappers.
- Validation schemas use `yup` and go alongside the form section file.

## Tables

- Use the existing `components/custom-table/` wrapper built on TanStack Table.
- Pass required props: `columns`, `data`, async states (`isFetching`, `isLoading`, `isError`, `isSuccess`), pagination (`totalPages`, `currentPage`, `onPageChange`).
- Include sort support via `onSortByChange` when needed.
- Handle all states: loading (skeleton), error, empty, and success.

## Next.js App Router

- Page components in `app/` should be thin wrappers rendering a `sections/` component.
- Use `'use client'` directive only when the component needs hooks, event handlers, or browser APIs.
- Server components are the default — keep them server-side when possible.
- Protected routes go in `app/(app)/` — wrapped in `AuthGuard` + `DashboardLayout`.
- Guest-only routes go in `app/(auth)/` — wrapped in `GuestGuard`.
- Route path constants are defined in `path.ts` — always reference them, don't hardcode route strings.

## Auth & Guards

- `AuthGuard`: redirects unauthenticated users to login with `returnTo` query param.
- `GuestGuard`: redirects authenticated users away from auth pages to dashboard.
- `PermissionPageGuard`: HOC that checks `user.userPermissions` — use for permission-gated pages.
- `AuthInitializer` (`hoc/with-auth-initializer.tsx`): validates session on app init via refresh token.
- `SumsubVerificationGuard`: checks KYC/KYB completion status.

## Performance

- Lazy-load heavy sections with `next/dynamic` for below-the-fold or modal content.
- Images: use `next/image` — never raw `<img>` tags.
- Avoid inline arrow functions in JSX `onClick` only in frequently re-rendered lists — simple handlers in forms/modals are fine.
