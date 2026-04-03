import { baseAPI } from "@root/services/base-api";
import { ONBOARDING, USERS } from "@root/services/tags";

// Helper function to build query parameters from an object
export const buildQueryParams = (
  params: Record<string, any>,
  options?: { includeUndefined?: boolean; excludeKeys?: string[] }
): URLSearchParams => {
  const queryParams = new URLSearchParams();
  const { includeUndefined = false, excludeKeys = [] } = options || {};

  Object.entries(params).forEach(([key, value]) => {
    // Skip excluded keys
    if (excludeKeys.includes(key)) return;

    // Handle undefined values
    if (value === undefined && !includeUndefined) return;

    // Handle null and empty string values
    if (value === null || value === "") return;

    // Handle number 0 (which is falsy but valid)
    if (typeof value === "number" && value === 0) {
      queryParams.append(key, String(value));
      return;
    }

    // Handle truthy values
    if (value) {
      queryParams.append(key, String(value));
    }
  });

  return queryParams;
};

export const onboardingAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getOnboardingWidgetsData: builder.query<any, { type: string }>({
      query: ({ type }) => ({
        url: `/dashboard/widgets?type=${type}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: [ONBOARDING],
    }),
    getOnboardingGraphData: builder.query<any[],{ type: string }>({
      query: ({ type }) => ({
        url: `/dashboard/graphs?type=${type}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: [ONBOARDING],
    }),
    getCompaniesOnboarding: builder.query<any,any>({
      query: (params) => {
        const queryParams = buildQueryParams(params, { includeUndefined: true });
        const queryString = queryParams.toString();

        return {
          url: `/Companies${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: [ONBOARDING, USERS],
    }),
    downloadCompanies: builder.query<Blob, any>({
      query: (params) => {
        const queryParams = buildQueryParams(params);
        const queryString = queryParams.toString();

        return {
          url: `Companies/download?${queryString}`,
          method: "GET",
          responseHandler: async (response) => {
            if (response.ok) {
              return await response.blob();
            }
            return await response.json();
          },
        };
      },
    }),
    getActivityLogsOnboarding: builder.query<any, any>({
      query: (params) => ({
        url: `/activity-logs`,
        method: "GET",
        params,
        responseHandler: async (response) => {
          const contentType = response.headers.get("content-type") ?? "";
          if (contentType.includes("application/json")) {
            return response.json();
          }
          return response.blob();
        },
      }),
      providesTags: [ONBOARDING],
    }),
  }),
});

export const {
  useGetOnboardingWidgetsDataQuery,
  useGetOnboardingGraphDataQuery,
  useGetCompaniesOnboardingQuery,
  useLazyGetCompaniesOnboardingQuery,
  useLazyDownloadCompaniesQuery,
  useGetActivityLogsOnboardingQuery,
  useLazyGetActivityLogsOnboardingQuery,
} = onboardingAPI;

