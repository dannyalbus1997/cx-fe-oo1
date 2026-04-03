import { baseAPI } from '@services/base-api';
import { USERS_ACCOUNTS } from '@root/services/tags';
import { createOnQueryStarted } from '@root/utils/helper';
import { API_ENDPOINTS } from '@root/constants/api-endpoints';

const usersAccountsAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getAccounts: builder.query({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.GET_ACCOUNTS,
                method: 'GET',
                params,
            }),
            onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
        }),

        getAccountById: builder.query({
            query: (id: string) => ({
                url: `${API_ENDPOINTS?.USERS_ACCOUNTS?.GET_ACCOUNTS}/${id}`,
                method: 'GET',
            }),
        }),

        getTransactionsByAccount: builder.query({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.GET_TRANSACTIONS_BY_ACCOUNT,
                method: 'GET',
                params,
            }),
            onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
        }),

        getTransactionsDetailsById: builder.query({
            query: ({ id }) => ({
                url: `${API_ENDPOINTS?.USERS_ACCOUNTS?.GET_TRANSACTIONS_DETAILS}/${id}`,
                method: 'GET',
            }),
            onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
        }),

        getTransactionsLimits: builder.query({
            query: (accountId: string) => ({
                url: `${API_ENDPOINTS?.USERS_ACCOUNTS?.GET_TRANSACTIONS_LIMITS}/${accountId}`,
                method: 'GET',
            }),
            transformResponse: (response: {
                data?: { limits?: unknown[]; minimumBalanceLimit?: unknown } | unknown[];
                limits?: unknown[];
                minimumBalanceLimit?: unknown;
            }) => {
                const unwrapped = response?.data ?? response;
                if (Array.isArray(unwrapped)) return { limits: unwrapped, minimumBalanceLimit: null };
                return unwrapped;
            },
            onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
        }),

        getMyRequests: builder.query({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.GET_MY_REQUESTS,
                method: 'GET',
                params,
            }),
        }),

        transactionAccountDetailsDownload: builder.query<
            Blob,
            {
                params: {
                    accountId: string;
                    format: 'pdf' | 'excel' | 'csv';
                    limit?: number;
                    offset?: number;
                    search?: string;
                    status?: string;
                    transferDirection?: string;
                    dateFrom?: string;
                    dateTo?: string;
                    meta?: string;
                    filename?: string;
                };
            }
        >({
            query: ({ params }) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.GET_TRANSACTION_ACCOUNT_DETAILS_DOWNLOAD,
                method: 'GET',
                params,
                responseHandler: (response) => response.blob(),
            }),
        }),

        requestNewAccount: builder.mutation({
            query: (body: any) => ({
                url: API_ENDPOINTS?.USERS_ACCOUNTS?.ACCOUNT_REQUEST,
                method: "POST",
                body,
            }),
            onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
        }),
        
    }),
});

export const {
    useGetTransactionsDetailsByIdQuery,
    useRequestNewAccountMutation,
    useGetTransactionsByAccountQuery,
    useGetTransactionsLimitsQuery,
    useGetAccountsQuery,
    useGetAccountByIdQuery,
    useGetMyRequestsQuery,
    useLazyTransactionAccountDetailsDownloadQuery,
} = usersAccountsAPI;