import { baseAPI } from "@root/services/base-api";
import { FEE_PROFILES } from "@root/services/tags";

export const feeProfilesAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getFeeProfiles: builder.query({
      query: (params: { serviceProviderId: string; search?: string; all?: boolean }) => ({
        url: "/fee-profile",
        method: "GET",
        params: {
          serviceProviderId: params.serviceProviderId,
          all: params.all ?? true,
          ...(params.search ? { search: params.search } : {}),
        },
      }),
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: [FEE_PROFILES],
    }),
  }),
});

export const { useLazyGetFeeProfilesQuery } = feeProfilesAPI;
