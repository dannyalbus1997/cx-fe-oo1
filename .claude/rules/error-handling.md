---
description: Error handling patterns for RTK Query services, store, and components
globs: "{services,store,hoc,sections}/**/*.{ts,tsx}"
---

# Error Handling

## RTK Query — Service Level

- API errors are handled by RTK Query's `isError` / `error` states — do not wrap queries in try/catch at the service level.
- Do not use `onQueryStarted` for error handling — the project handles errors at the component level.
- `transformResponse` is for data shape normalization only (e.g., wrapping raw responses) — not error transforms.
- No global error interceptor exists in `base-api.ts` — all error handling is decentralized to components.

## Component Level — Mutation Error Pattern

Follow the established pattern when calling mutations:

```typescript
try {
  await mutation(payload).unwrap();
  toast.success("Operation succeeded");
  // handle success (navigate, close modal, etc.)
} catch (err: any) {
  const message = err?.data?.message ?? err?.message ?? "Default error message";
  toast.error(message);
}
```

- Always `.unwrap()` mutation results to enable try/catch.
- Extract error messages from `err?.data?.message` first, then `err?.message`, then a fallback string.
- Always provide a meaningful fallback message — never show empty toast notifications.
- Use `react-hot-toast` (`toast.success`, `toast.error`) for user-facing notifications.

## Component Level — Query Error Pattern

For queries, use RTK Query's return states:

```typescript
const { data, isLoading, isError, error } = useGetSomethingQuery(params);
```

- Show loading skeleton or spinner during `isLoading`.
- Show error UI during `isError` — use the custom table's built-in `ApiErrorState` for table views.
- Never silently ignore `isError` — always show feedback to the user.

## Auth Errors

- Auth refresh failures trigger automatic logout via `authActions.logout()` in `AuthInitializer`.
- Do not add custom error handling for 401 responses — the auth flow handles token refresh.

## General Rules

- Never swallow errors silently with empty catch blocks.
- Handle every rejected promise — no floating async calls.
- Never expose stack traces, internal paths, or raw API error details to the user.
- No `console.error` in committed code — errors should surface through toast or error UI states.
