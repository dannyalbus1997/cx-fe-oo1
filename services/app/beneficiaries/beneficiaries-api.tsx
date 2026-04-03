import { baseAPI } from "../../base-api";
import { BENEFICIARIES } from "../../tags";

export const beneficiariesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    validateBeneficieries: builder.mutation<any, any>({
      query: (body) => ({
        url: "beneficiaries/validate",
        method: "POST",
        body,
      }),
    }),

    addBeneficiary: builder.mutation({
      query: (body) => ({
        url: "beneficiaries",
        method: "POST",
        body,
      }),
      invalidatesTags: [BENEFICIARIES],
    }),



    getBeneficiaries: builder.query<any, { params?: Record<string, any> }>({
      query: ({ params } = {}) => ({
        url: "beneficiaries",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data ? response : { data: response as any, message: "", errors: null };
      },
      providesTags: [BENEFICIARIES],
    }),

    getBeneficiaryById: builder.query<any, { params: Record<string, any> }>({
      query: ({ params }) => ({
        url: "beneficiaries/get",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: (result, error, { params }) => {
        const beneficiaryId = (params as any)?.beneficiaryId;
        return [{ type: BENEFICIARIES, id: beneficiaryId || "unknown" }];
      },
    }),

    deleteBeneficiaryAccount: builder.mutation<
      { message: string; success: boolean },
      { params: Record<string, any> }
    >({
      query: ({ params }) => ({
        url: "beneficiaries/delete-account",
        method: "DELETE",
        params,
      }),
      invalidatesTags: [BENEFICIARIES],
    }),
  }),
});

export const {
  useValidateBeneficieriesMutation,
  useAddBeneficiaryMutation,
  useGetBeneficiariesQuery,
  useLazyGetBeneficiariesQuery,
  useGetBeneficiaryByIdQuery,
  useLazyGetBeneficiaryByIdQuery,
  useDeleteBeneficiaryAccountMutation,
} = beneficiariesAPI;
