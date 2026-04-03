# Project-Level Claude Instructions

## Overview

This is the **COSMONYX** frontend — a Next.js 15 fintech application with MUI v6, Redux Toolkit, and RTK Query.

## Key Principles

- **Never modify** `.env`, `.env.local`, or any file containing secrets.
- **Always use** path aliases (`@components/*`, `@services/*`, etc.) — never relative `../../` imports.
- **Always use** `import type` for type-only imports (enforced by ESLint).
- **File names** must be kebab-case (enforced by `eslint-plugin-unicorn`).

## Before Committing

Run these checks and fix any errors before suggesting a commit:

```bash
npm run type-check
npm run lint
npm run format:check
```

## API / Services

- New API endpoints go in `services/app/` as separate files.
- Always register new cache tags in `services/tags.ts`.
- Use the existing `baseApi` from `services/base-api.ts` — do not create new `createApi` instances.

## Components

- Reusable UI goes in `components/`.
- Page-specific sections go in `sections/<feature>/`.
- Form fields must use `components/rhf/` wrappers with React Hook Form + Yup.

## Styling

- Use MUI `sx` prop or `tss-react` `makeStyles` — no inline CSS objects outside `sx`.
- Reference theme tokens (palette, spacing, typography) — no hardcoded hex colors.
- Respect the custom breakpoints: `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `xxl`.

## Rules

Modular rules are in `.claude/rules/` — Claude Code loads them automatically:
- `rules/code-style.md` — General TypeScript/code style
- `rules/frontend/react.md` — React & Next.js patterns
- `rules/error-handling.md` — Error handling in services/store/hoc
- `rules/security.md` — Security rules for auth, guards, services

## Agents

Specialist agents in `.claude/agents/` for code review workflows:
- `code-reviewer.md` — Code quality, correctness, maintainability
- `security-reviewer.md` — OWASP-style vulnerability detection
- `performance-reviewer.md` — Bottlenecks, memory leaks, re-renders
- `frontend-designer.md` — Production-grade UI with design tokens
- `doc-reviewer.md` — Documentation accuracy and completeness

## Skills (Slash Commands)

- `/ship` — Stage, commit, push, and create PR with confirmations
- `/pr-review` — Delegate code review to specialist agents
- `/debug-fix` — Structured bug investigation and fix
- `/explain` — Explain code with diagrams and mental models
- `/refactor` — Safe refactoring with test safety net
- `/hotfix` — Emergency production fix workflow
- `/frontend-form-skill` — Build production-ready forms (RHF + Yup + RTK Query)
- `/frontend-page` — Scaffold a new page with route, section, and guards
- `/frontend-component` — Create a reusable MUI component with TypeScript props
- `/frontend-table` — Build a data table with TanStack Table and server-side pagination
- `/frontend-api` — Create an RTK Query API service with cache tags

## Hooks

Safety hooks in `.claude/hooks/` run automatically:
- **PreToolUse (Bash):** `block-dangerous-commands.sh` — blocks force push, push to main, destructive ops
- **PreToolUse (Edit|Write):** `protect-files.sh` — blocks edits to .env, .pem, lock files; `scan-secrets.sh` — detects accidental secrets; `warn-large-files.sh` — blocks writes to build output/binaries
- **PostToolUse (Edit|Write):** `format-on-save.sh` — auto-runs Prettier after edits
- **SessionStart:** `session-start.sh` — injects git context (branch, last commit, changes)
