import { baseAPI } from "@root/services/base-api";
import { INTEGRATIONFEE } from "@root/services/tags";

export interface FeePlanItem {
  feeAmount: number;
  currencyCode: string;
  serviceProviderId: string;
}

export interface FeePlan {
  id: string;
  name: string;
  isActive: boolean;
  feePlanItems: FeePlanItem[];
}

export interface AccountIntegrationFeeByAccount {
  accountId: string;
  feePlanId: string;
  feePlan: FeePlan;
  feeAmount: number;
  feeDeductedAt: string | null;
  intgFeeEnabled: boolean;
  intgFeeStatus: string;
}

export const accountsIntegrationFeeAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getFeePlan: builder.query({
      query: (params: any) => ({
        url: `/fee-plan`,
        method: "GET",
        params,
      }),
      providesTags: [INTEGRATIONFEE],
    }),
    addFeePlan: builder.mutation({
      query: (body: any) => ({
        url: `/fee-plan`,
        method: "POST",
        body,
      }),
      invalidatesTags: [INTEGRATIONFEE],
    }),
    updateFeePlan: builder.mutation({
      query: ({
        id,
        ...body
      }: any) => ({
        url: `/fee-plan/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: INTEGRATIONFEE, id },
        INTEGRATIONFEE,
      ],
    }),
    getFeePlanById: builder.query({
      query: (id: string) => ({
        url: `/fee-plan/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: INTEGRATIONFEE, id }],
    }),

    getServiceProviderCurrencyList: builder.query({
      query: () => ({
        url: `/service-provider/list`,
        method: "GET",
      }),
      providesTags: [INTEGRATIONFEE],
    }),

    getAccountIntegrationFeeDeductionDetails: builder.query({
      query: ({ id, params }: { id: string, params: any }) => ({
        url: `/fee-plan/${id}/deduction-details`,
        method: "GET",
        params,
      }),
      providesTags: [INTEGRATIONFEE],
    }),

    getAccountIntegrationFeeByAccountId: builder.query({
      query: (accountId: string) => ({
        url: `/account-integration-fee/account/${accountId}`,
        method: "GET",
      }),
      providesTags: (result, error, accountId) => [
        { type: INTEGRATIONFEE, id: `ACCOUNT_${accountId}` },
        INTEGRATIONFEE,
      ],
    }),

    updateAccountIntegrationFee: builder.mutation({
      query: ({
        accountId,
        body,
      }: {
        accountId: string;
        body: { feePlanId?: string; intgFeeEnabled: boolean };
      }) => ({
        url: `/account-integration-fee/account/${accountId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result, error, { accountId }) => [
        { type: INTEGRATIONFEE, id: `ACCOUNT_${accountId}` },
        INTEGRATIONFEE,
      ],
    }),
  }),
});
export const {
  useGetFeePlanQuery,
  useAddFeePlanMutation,
  useUpdateFeePlanMutation,
  useGetFeePlanByIdQuery,
  useGetServiceProviderCurrencyListQuery,
  useGetAccountIntegrationFeeDeductionDetailsQuery,
  useGetAccountIntegrationFeeByAccountIdQuery,
  useUpdateAccountIntegrationFeeMutation,
} = accountsIntegrationFeeAPI;