---
name: frontend-form-skill
description: Build production-ready forms using React Hook Form, Yup validation, RHF components, and RTK Query integration
argument-hint: "<form description, e.g. 'create beneficiary form' or 'edit company details'>"
---

Build a production-ready form for: **$ARGUMENTS**

## Step 1: Understand Requirements

- Parse the form description to identify fields, field types, and validation needs
- Check if a similar form already exists in `sections/` that can be referenced
- Identify the API endpoint this form submits to (check `services/app/`)

## Step 2: Discover Existing Patterns

Before writing anything, read these to match project conventions:

1. **RHF components** — check `components/rhf/index.tsx` for available wrappers:
   - `RHFTextField`, `RHFSelect`, `RHFSearchableSelect`, `RHFDatePicker`
   - `RHFCheckbox`, `RHFRadioGroup`, `RHFFilesUpload`, `RHFSignaturePad`
   - `RHFCountrySelect`, `RHFStateSelect`, `RHFCitySelect`
   - `RHFTelInput`, `RHFSearchableSelectAsync`, `RHFSearchableSelectMultiple`
2. **FormProvider** — always wrap forms with `FormProvider` from `@components/rhf`
3. **Existing form sections** — find a similar form in `sections/` and match its patterns
4. **API services** — check `services/app/` for existing endpoints or create a new one

## Step 3: Create Validation Schema

Create a Yup schema file alongside the form section:

- Use `yup.object().shape({...})` with proper types
- Use descriptive error messages
- Handle conditional validation with `.when()`
- Export both the schema and the inferred TypeScript type via `yup.InferType`

## Step 4: Build the Form Component

Structure:
```
sections/<feature>/
  ├── <feature>-form.tsx        # Form component
  ├── <feature>-schema.ts       # Yup validation schema
  └── index.tsx                 # Section wrapper (if needed)
```

Rules:
- Use `useForm` with `yupResolver` and typed `defaultValues`
- Wrap with `FormProvider` from `@components/rhf`
- Use existing RHF wrappers — never raw MUI inputs
- Use `Stack` / `Grid` for layout with proper spacing
- Use `LoadingButton` from `@mui/lab` for submit buttons
- Handle `isLoading` state from RTK Query mutation
- Show success/error feedback via `react-hot-toast`

## Step 5: API Integration

- Use existing RTK Query mutation from `services/app/` or create a new one
- Use `baseApi.injectEndpoints()` — never create a new `createApi` instance
- Register any new cache tags in `services/tags.ts`
- Handle the mutation response: invalidate relevant tags on success

## Step 6: Verify

- Ensure all imports use path aliases (`@components/`, `@services/`, etc.)
- Ensure `import type` for type-only imports
- Ensure file names are kebab-case
- Run `npm run type-check` and `npm run lint` to confirm no errors
