import { baseAPI } from "../../../base-api";
import { FEE_PROFILES } from "../../../tags";

type FeeProfilesQueryArgs = {
  params?: Record<string, any>;
};

export const feeProfilesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getFeeProfiles: builder.query<any, FeeProfilesQueryArgs>({
      query: ({ params }: FeeProfilesQueryArgs = {}) => ({
        url: "fee-profile",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data ? response : { data: response as any, message: "", errors: null };
      },
      providesTags: [FEE_PROFILES],
    }),
    getFeeProfilePaymentMethods: builder.query<any, any>({
      query: ({ params }) => ({
        url: "fee-profile/payment-methods",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data ? response : { data: response as any, message: "", errors: null };
      },
      providesTags: [FEE_PROFILES],
    }),
    getFeeProfileById: builder.query<any, any>({
      query: ({ params }) => ({
        url: `fee-profile/${params.id}`,
        method: "GET",
        params,
      }),
      providesTags: [FEE_PROFILES],
    }),
    postFeeProfile: builder.mutation<any, any>({
      query: (body) => ({
        url: `fee-profile`,
        method: "POST",
        body,
      }),
      invalidatesTags: [FEE_PROFILES],
    }),
    updateFeeProfile: builder.mutation<any, any>({
      query: ({ body, params }) => ({
        url: `fee-profile/${params.id}`,
        method: "PATCH",
        body,
        params,
      }),
      invalidatesTags: [FEE_PROFILES],
    }),
  }),
});

export const {
  useGetFeeProfilesQuery,
  usePostFeeProfileMutation,
  useGetFeeProfileByIdQuery,
  useGetFeeProfilePaymentMethodsQuery,
  useUpdateFeeProfileMutation,
} = feeProfilesAPI;


