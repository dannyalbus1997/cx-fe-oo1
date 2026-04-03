import { baseAPI } from "../../base-api";
import { OPENPAYD } from "../../tags";

export const openpaydAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getCompanyAccounts: builder.query<any, { companyId: string }>({
      query: ({ companyId }) => ({
        url: `openpayd/accounts`,
        method: "GET",
        params: { companyId },
      }),
      providesTags: (result, error, { companyId }) => [
        { type: OPENPAYD, id: `COMPANY_${companyId}` },
        OPENPAYD,
      ],
    }),
    getOpenPaydAccountById: builder.query<any, { id: string }>({
      query: ({ id }) => ({
        url: `openpayd/accounts/${id}`,
        method: "GET",
      }),
    }),
    createOpenPaydAccount: builder.mutation({
      query: ({ companyId, body }) => ({
        url: `openpayd/accounts`,
        method: "POST",
        params: { companyId },
        body,
      }),
      invalidatesTags: (result, error, { companyId }) => [
        { type: OPENPAYD, id: `COMPANY_${companyId}` },
        OPENPAYD,
      ],
    }),
    updateOpenPaydAccount: builder.mutation({
      query: ({ id, body }) => ({
        url: `openpayd/accounts/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [OPENPAYD],
    }),
    getAccTransactionLimits: builder.query<any, { accountId: string }>({
      query: ({ accountId }) => ({
        url: `acc-transaction-limits/${accountId}`,
        method: "GET",
      }),
      providesTags: (result, error, { accountId }) => [
        { type: OPENPAYD, id: `ACC_LIMITS_${accountId}` },
        OPENPAYD,
      ],
    }),
    createAccTransactionLimit: builder.mutation<any, any>({
      query: (body) => ({
        url: `acc-transaction-limits`,
        method: "POST",
        body,
      }),
    }),
    createOrUpdateAccTransactionLimits: builder.mutation<any, any>({
      query: (body) => ({
        url: `acc-transaction-limits`,
        method: "POST",
        body: {
          accountId: body.accountId,
          limits: body.limits,
          effectiveFrom: body.effectiveFrom,
          ...(body.minimumBalanceLimit != null
            ? { minimumBalanceLimit: body.minimumBalanceLimit }
            : {}),
        },
      }),
      invalidatesTags: [OPENPAYD],
    }),
    getAccountTransactionFee: builder.query<any, { accountId: string }>({
      query: ({ accountId }) => ({
        url: `transaction-fee/account/${accountId}`,
        method: "GET",
      }),
      transformResponse: (response: any) =>
        response?.data != null ? response : { data: response },
    }),
    postTransactionFee: builder.mutation({
      query: (body) => ({
        url: `transaction-fee`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetCompanyAccountsQuery,
  useGetOpenPaydAccountByIdQuery,
  useGetAccTransactionLimitsQuery,
  useGetAccountTransactionFeeQuery,
  usePostTransactionFeeMutation,
  useCreateOpenPaydAccountMutation,
  useUpdateOpenPaydAccountMutation,
  useCreateAccTransactionLimitMutation,
  useCreateOrUpdateAccTransactionLimitsMutation,
} = openpaydAPI;
