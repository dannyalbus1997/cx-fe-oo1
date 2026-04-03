---
name: frontend-api
description: Create an RTK Query API service with endpoints, cache tags, and type-safe request/response types
argument-hint: "<service description, e.g. 'notifications API' or 'user settings endpoints'>"
---

Create an API service for: **$ARGUMENTS**

## Step 1: Understand Requirements

- Identify the endpoints needed (GET, POST, PUT, DELETE)
- Determine request/response types for each endpoint
- Identify cache invalidation relationships

## Step 2: Discover Existing Patterns

Before writing:

1. Read `services/base-api.ts` to understand the base API setup
2. Read `services/tags.ts` to see existing cache tags
3. Find a similar service in `services/app/` and match its structure
4. Check API documentation or backend contracts for endpoint shapes

## Step 3: Define Types

Create request/response types either inline or in `types/`:

```typescript
export interface FeatureItem {
  id: string;
  // ... fields
}

export interface FeatureListResponse {
  data: FeatureItem[];
  total: number;
  page: number;
}

export interface CreateFeaturePayload {
  // ... fields
}
```

## Step 4: Register Cache Tags

Add new tag types to `services/tags.ts`:

```typescript
export const TAG_TYPES = {
  // ... existing tags
  FeatureName: 'FeatureName',
} as const;
```

Register them in `base-api.ts` `tagTypes` array if not already there.

## Step 5: Create the Service

File: `services/app/<feature-name>.ts`

```typescript
import { baseApi } from '@services/base-api';
import { TAG_TYPES } from '@services/tags';

const featureApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFeatures: builder.query<ResponseType, ParamsType>({
      query: (params) => ({
        url: '/endpoint',
        params,
      }),
      providesTags: [TAG_TYPES.FeatureName],
    }),
    createFeature: builder.mutation<ResponseType, PayloadType>({
      query: (body) => ({
        url: '/endpoint',
        method: 'POST',
        body,
      }),
      invalidatesTags: [TAG_TYPES.FeatureName],
    }),
  }),
});

export const { useGetFeaturesQuery, useCreateFeatureMutation } = featureApi;
```

Rules:
- **Always use `baseApi.injectEndpoints()`** — never create a new `createApi`
- **Always provide/invalidate tags** for proper cache management
- **Type all request/response** shapes — no `any`
- **Use `import type`** for type-only imports
- **Export generated hooks** for use in components
- Use `query` for GET requests (builder.query), `mutation` for POST/PUT/DELETE (builder.mutation)
- Use `transformResponse` if the API response needs reshaping

## Step 6: Verify

- Ensure all imports use path aliases
- Ensure `import type` for type-only imports
- Ensure kebab-case filename
- Ensure tags are registered in `services/tags.ts`
- Run `npm run type-check` and `npm run lint`
