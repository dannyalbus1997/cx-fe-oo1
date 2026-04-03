---
name: frontend-table
description: Build a data table with TanStack Table, custom-table wrapper, server-side pagination, and RTK Query
argument-hint: "<table description, e.g. 'transactions list table' or 'user accounts table'>"
---

Build a data table for: **$ARGUMENTS**

## Step 1: Understand Requirements

- Identify the data source (which API endpoint)
- Determine columns, sortable fields, filters, and actions
- Check if pagination is server-side or client-side
- Identify row actions (edit, delete, view, etc.)

## Step 2: Discover Existing Patterns

Before writing:

1. Read `components/custom-table/index.tsx` to understand the table wrapper API
2. Find a similar table in `sections/` and match its column definition pattern
3. Check `services/app/` for the data-fetching endpoint
4. Look at how existing tables handle pagination params, search, and filters

## Step 3: Define Column Configuration

Create column definitions using `@tanstack/react-table`:

```typescript
const columns = useMemo<ColumnDef<DataType>[]>(() => [
  {
    header: 'Column Name',
    accessorKey: 'fieldName',
    cell: ({ row }) => (/* render cell */),
  },
  // ... more columns
], []);
```

Rules:
- Type the columns with `ColumnDef<YourDataType>[]`
- Use `accessorKey` for simple field access, `accessorFn` for computed values
- Custom `cell` renderers for formatted data (dates, currency, status badges)
- Add action columns with edit/delete/view buttons as needed

## Step 4: Build the Table Section

Structure:
```
sections/<feature>/
  ├── index.tsx                    # Main section with table
  ├── <feature>-columns.tsx        # Column definitions (if complex)
  ├── <feature>-filters.tsx        # Filter components (if needed)
  └── types.ts                     # Types
```

Rules:
- Use the project's `CustomTable` wrapper from `@components/custom-table`
- Implement server-side pagination with query params
- Use RTK Query hook for data fetching with pagination/filter params
- Add search input with debounced value if needed
- Show loading skeleton or spinner during fetches
- Handle empty states

## Step 5: API Integration

- Use existing RTK Query query from `services/app/` or create a new one
- Pass pagination params (`page`, `limit`, `search`, `sort`) as query args
- Handle the paginated response shape (items, total, page, etc.)

## Step 6: Verify

- Ensure all imports use path aliases
- Ensure `import type` for type-only imports
- Ensure kebab-case file names
- Run `npm run type-check` and `npm run lint`
