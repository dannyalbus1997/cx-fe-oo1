
import { API_ENDPOINTS } from '@root/constants/api-endpoints';
import { TRANSFER_AND_PAYMENTS } from '@root/services/tags';
import { createOnQueryStarted } from '@root/utils/helper';
import { baseAPI } from '@services/base-api';

const transferAndPaymentsAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        postTransferAndPayments: builder.mutation({
            query: ({ body }) => ({
                url: API_ENDPOINTS?.TRANSACTIONS?.POST,
                method: 'POST',
                body,
            }),
            onQueryStarted: createOnQueryStarted([TRANSFER_AND_PAYMENTS], baseAPI),
        }),

        postPayout: builder.mutation({
            query: ({ body }) => ({
                url: API_ENDPOINTS?.TRANSACTIONS?.POST_PAYOUT,
                method: "POST",
                body,
            }),
            onQueryStarted: createOnQueryStarted([TRANSFER_AND_PAYMENTS], baseAPI),
        }),

        postTransactionScheduler: builder.mutation({
            query: ({ body }) => ({
                url: API_ENDPOINTS?.TRANSACTIONS?.POST_TRANSACTION_SCHEDULER,
                method: "POST",
                body,
            }),
            onQueryStarted: createOnQueryStarted([TRANSFER_AND_PAYMENTS], baseAPI),
        }),

        postTransactionFee: builder.mutation({
            query: ({ body }) => ({
                url: API_ENDPOINTS?.TRANSACTIONS?.POST_TRANSACTION_FEE,
                method: "POST",
                body,
            }),
            onQueryStarted: createOnQueryStarted([TRANSFER_AND_PAYMENTS], baseAPI),
        }),
    }),
});

export const {
    usePostTransactionSchedulerMutation,
    usePostTransferAndPaymentsMutation,
    usePostTransactionFeeMutation,
    usePostPayoutMutation,
} = transferAndPaymentsAPI;
