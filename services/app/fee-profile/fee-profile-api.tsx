import { baseAPI } from "@root/services/base-api";
import { FEE_PROFILES } from "@root/services/tags";
import type { FeeProfile, FeeProfilePayload } from "@root/types/fee-profile";


export const feeProfileAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    // Get all fee profiles
    getFeeProfiles: builder.query<FeeProfile[], void>({
      query: () => ({ url: "fee-profile", method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: [FEE_PROFILES],
    }),

    // Get single fee profile by ID
    getFeeProfileById: builder.query<FeeProfile, string>({
      query: (id: string) => ({ url: `fee-profile/${id}`, method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: [FEE_PROFILES],
    }),

    // Create fee profile
    createFeeProfile: builder.mutation<any, FeeProfilePayload>({
      query: (body: FeeProfilePayload) => ({
        url: "fee-profile",
        method: "POST",
        body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: [FEE_PROFILES],
    }),

    // Update fee profile
    updateFeeProfile: builder.mutation<any, { id: string; data: Partial<FeeProfilePayload> }>({
      query: ({ id, data }) => ({
        url: `fee-profile/${id}`,
        method: "PATCH",
        body: data,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: [FEE_PROFILES],
    }),

    // Delete fee profile
    deleteFeeProfile: builder.mutation<any, string>({
      query: (id: string) => ({
        url: `fee-profile/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: [FEE_PROFILES],
    }),
  }),
});

export const {
  useGetFeeProfilesQuery,
  useGetFeeProfileByIdQuery,
  useCreateFeeProfileMutation,
  useUpdateFeeProfileMutation,
  useDeleteFeeProfileMutation,
} = feeProfileAPI;
