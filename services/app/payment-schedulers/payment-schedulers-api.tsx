
import { API_ENDPOINTS } from '@root/constants/api-endpoints';
import { PAYMENT_SCHEDULERS } from '@root/services/tags';
import { createOnQueryStarted } from '@root/utils/helper';
import { baseAPI } from '@services/base-api';

const paymentSchedulersAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getPaymentSchedulers: builder.query({
            query: (params?: Record<string, any>) => ({
                url: API_ENDPOINTS?.PAYMENT_SCHEDULERS?.GET,
                method: 'GET',
                params,
            }),
            providesTags: [PAYMENT_SCHEDULERS],
        }),

        postPaymentScheduler: builder.mutation({
            query: ({ body }) => ({
                url: API_ENDPOINTS?.PAYMENT_SCHEDULERS?.POST,
                method: 'POST',
                body,
            }),
            onQueryStarted: createOnQueryStarted([PAYMENT_SCHEDULERS], baseAPI),
        }),

        patchPaymentSchedulerActive: builder.mutation<any, { id: string; isActive: boolean }>({
            query: ({ id, isActive }) => ({
                url: `/payment-schedulers/${id}/active`,
                method: 'PATCH',
                body: {
                    isActive,
                },
            }),
            onQueryStarted: createOnQueryStarted([PAYMENT_SCHEDULERS], baseAPI),
        }),

        editPaymentScheduler: builder.mutation<any, { id: string; body: Record<string, any> }>({
            query: ({ id, body }) => ({
                url: `/payment-schedulers/${id}`,
                method: 'PATCH',
                body,
            }),
            onQueryStarted: createOnQueryStarted([PAYMENT_SCHEDULERS], baseAPI),
        }),

        getPaymentSchedulerById: builder.query<any, string>({
            query: (id) => ({
                url: `/payment-schedulers/${id}`,
                method: 'GET',
            }),
            providesTags: [PAYMENT_SCHEDULERS],
        }),

        deletePaymentScheduler: builder.mutation<any, string>({
            query: (id) => ({
                url: `/payment-schedulers/${id}`,
                method: 'DELETE',
            }),
            onQueryStarted: createOnQueryStarted([PAYMENT_SCHEDULERS], baseAPI),
        }),
    }),
});

export const {
    useGetPaymentSchedulersQuery,
    usePostPaymentSchedulerMutation,
    usePatchPaymentSchedulerActiveMutation,
    useEditPaymentSchedulerMutation,
    useGetPaymentSchedulerByIdQuery,
    useDeletePaymentSchedulerMutation,
} = paymentSchedulersAPI;
