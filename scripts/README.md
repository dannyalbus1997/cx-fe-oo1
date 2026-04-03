# Scripts

## rename-to-kebab-case.js

A script to automatically rename files from PascalCase/camelCase to kebab-case and update all import statements.

### Usage

```bash
# Dry run (preview changes without applying)
npm run rename:kebab -- --dry-run sections/app/settings

# Rename files in a specific directory
npm run rename:kebab sections/app/settings

# Or use node directly
node scripts/rename-to-kebab-case.js sections/app/settings

# Rename files in current directory (default)
node scripts/rename-to-kebab-case.js .
```

### What it does

1. **Scans** the specified directory recursively for `.ts`, `.tsx`, `.js`, `.jsx` files
2. **Identifies** files that need renaming (PascalCase or camelCase filenames)
3. **Renames** files to kebab-case (e.g., `ProfileEdit.tsx` → `profile-edit.tsx`)
4. **Updates** all import/export statements in all files to reference the new filenames

### Examples

**Before:**
- `ProfileEdit.tsx`
- `useProfileEdit.tsx`
- `AccountIntegrationFee.tsx`

**After:**
- `profile-edit.tsx`
- `use-profile-edit.tsx`
- `account-integration-fee.tsx`

### Safety Features

- Skips files that are already in kebab-case
- Checks if target file already exists before renaming
- Preserves file extensions
- Updates imports in all files automatically
- Provides detailed output of what was changed

### Notes

- The script will skip `node_modules`, `.next`, `dist`, `build`, and `.git` directories
- Make sure to commit your changes before running the script
- The script updates imports but may need manual verification for complex cases

