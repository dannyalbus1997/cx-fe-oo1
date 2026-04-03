import { baseAPI } from '@services/base-api';
import { BENEFICIARIES, MASS_PAYOUT } from '@root/services/tags';
import { createOnQueryStarted } from '@root/utils/helper';
import { API_ENDPOINTS } from '@root/constants/api-endpoints';

const massPayoutAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getMassPayoutWidgets: builder.query<any, void>({
            query: () => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.GET_WIDGETS,
                method: 'GET',
            }),
            providesTags: [MASS_PAYOUT],
        }),
        getMassPayoutList: builder.query<any, { params: any }>({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT,
                method: 'GET',
                params,
            }),
            providesTags: [MASS_PAYOUT],
        }),
        getMassPayoutAccounts: builder.query({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.GET_ACCOUNTS,
                method: 'GET',
                params,
            }),
        }),
        csvValidation: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.POST_CSV_VALIDATION,
                method: "POST",
                body,
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        postBeneficiariesManual: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.POST_BENEFICIARIES_MANUAL,
                method: "POST",
                body,
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        postMassPayout: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT,
                method: "POST",
                body,
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        getMassPayoutBeneficiaries: builder.query({
            query: ({ id, params }: { id: string, params: Record<string, any> }) => ({
                url: `${API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT}/${id}${API_ENDPOINTS?.MASS_PAYOUT?.GET_BENEFICIARIES}`,
                method: 'GET',
                params,
            }),
            providesTags: [MASS_PAYOUT],
        }),
        postMassPayoutBeneficiaries: builder.mutation({
            query: ({ id, body }: { id: string, body: Record<string, any> }) => ({
                url: `${API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT}/${id}${API_ENDPOINTS?.MASS_PAYOUT?.GET_BENEFICIARIES}`,
                method: "POST",
                body,
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        deleteMassPayoutBeneficiary: builder.mutation<
            any,
            { id: string; beneficiaryId: string }
        >({
            query: ({ id, beneficiaryId }) => ({
                url: `${API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT}/${id}${API_ENDPOINTS?.MASS_PAYOUT?.GET_BENEFICIARIES}/${beneficiaryId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        updateMassPayoutBeneficiary: builder.mutation<
            any,
            { massPayoutId: string; body: Record<string, unknown> }
        >({
            query: ({ massPayoutId, body }) => ({
                url: `${API_ENDPOINTS?.MASS_PAYOUT?.MASS_PAYOUT}/${massPayoutId}${API_ENDPOINTS?.MASS_PAYOUT?.GET_BENEFICIARIES}`,
                method: "PATCH",
                body,
            }),
            invalidatesTags: [MASS_PAYOUT],
        }),
        getMassPayoutBeneficiariesAccounts: builder.query({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.MASS_PAYOUT?.GET_BENEFICIARIES_ACCOUNTS,
                method: 'GET',
                params,
            }),
            onQueryStarted: createOnQueryStarted([MASS_PAYOUT, BENEFICIARIES], baseAPI),
        }),
    }),
});

export const {
    useGetMassPayoutWidgetsQuery,
    useGetMassPayoutListQuery,
    useCsvValidationMutation,
    usePostMassPayoutMutation,
    useGetMassPayoutAccountsQuery,
    usePostBeneficiariesManualMutation,
    useGetMassPayoutBeneficiariesQuery,
    useDeleteMassPayoutBeneficiaryMutation,
    useUpdateMassPayoutBeneficiaryMutation,
    usePostMassPayoutBeneficiariesMutation,
    useGetMassPayoutBeneficiariesAccountsQuery,
} = massPayoutAPI;