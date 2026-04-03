---
description: Security rules for auth, guards, token handling, and data protection
globs: "{services,guards,hoc,store/slices/auth,app}/**/*.{ts,tsx}"
---

# Security

## Authentication & Token Handling

- Tokens are managed exclusively through the auth slice — never store or read tokens outside this flow.
- `keepLoggedIn` true → localStorage, false → sessionStorage. Never change this behavior.
- Refresh tokens are handled by `AuthInitializer` HOC — do not add parallel refresh logic.
- Never log tokens, passwords, or PII to console or error tracking.
- The `logout` reducer must clear all tokens and sensitive state — verify this when modifying auth.

## Route Guards

- All routes in `app/(app)/` must be protected by `AuthGuard` — never add unprotected routes here.
- All routes in `app/(auth)/` must use `GuestGuard` — authenticated users must not access login/signup.
- Permission-gated pages must use `PermissionPageGuard` with the correct permission constant from user permissions.
- Route guards are client-side enforcement only — server must also enforce authorization on API calls.

## XSS Prevention

- Never use `dangerouslySetInnerHTML` with user-supplied content. If HTML rendering is required, sanitize with DOMPurify.
- Use React JSX rendering (auto-escapes) for all user-visible text.
- Never use `eval()`, `Function()`, or `setTimeout(string)` with dynamic content.
- Validate and sanitize any user input used in `href`, `src`, or event handler attributes.

## Data Exposure

- Never expose raw API error objects to users — extract only the message string.
- Do not log full API responses that may contain PII or tokens.
- Only the `auth` slice is persisted in storage — never persist sensitive financial data in Redux persist.
- Verify that `NEXT_PUBLIC_` env vars do not contain secrets — these are exposed to the browser.

## Input Validation

- Validate all user input at the form level using `yup` schemas before submission.
- Sanitize file uploads: validate Content-Type, enforce size limits, sanitize filenames.
- Validate dynamic route params before using them in API calls or data lookups.

## Third-Party Integrations

- Sumsub SDK tokens must come from the server — never hardcode or cache them client-side.
- Verify that third-party SDK callbacks properly validate responses server-side.

## Open Redirect Prevention

- The `returnTo` query param used by `AuthGuard` must only accept internal paths — validate against `path.ts` constants or check for relative paths only.
- Never pass user-controlled values directly to `router.push` or `window.location` without validation.
