import { baseAPI } from "@root/services/base-api";
import { TRANSACTIONS } from "@root/services/tags";


export const transactionsAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getTransactions: builder.query({
      query: (params: any = {}) => ({
        url: "/transactions",
        method: "GET",
        params,
      }),
      providesTags: [TRANSACTIONS],
    }),
    getTransactionById: builder.query({
      query: (id: string) => ({
        url: `/transactions/${id}`,
        method: "GET",
      }),
      providesTags: [TRANSACTIONS],
    }),

    getReceivablesTransactions: builder.query({
      query: (params: any = {}) => ({
        url: "/transactions/receivables",
        method: "GET",
        params,
      }),
      providesTags: [TRANSACTIONS],
    }),

    getTransactionDownload: builder.query({
      query: (params: any = {}) => ({
        url: `/transactions/download`,
        params,
        method: "GET",
        responseHandler: (response) => response.blob(),
      }),
      providesTags: [TRANSACTIONS],
    }),

    getReceivablesTransactionsDownload: builder.query({
      query: (params: any = {}) => ({
        url: `/transactions/receivables/download`,
        params,
        method: "GET",
        responseHandler: (response) => response.blob(),
      }),
      providesTags: [TRANSACTIONS],
    }),

    getTransactionDownloadPdf: builder.query<Blob, string>({
      query: (transactionId: string) => ({
        url: `/transactions/${transactionId}/download-pdf`,
        method: "GET",
        responseHandler: (response) => response.blob(),
      }),
      providesTags: [TRANSACTIONS],
    }),




    executeTransactionAction: builder.mutation({
      query: ({ transactionId, body }: any) => ({
        url: `/transactions/${transactionId}/actions`,
        method: "POST",
        body,
      }),
      invalidatesTags: [TRANSACTIONS],
    }),
    getTransactionNotes: builder.query({
      query: (transactionId: string) => ({
        url: `/transactions/${transactionId}/notes`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data != null ? response : { data: response };
      },
      providesTags: [TRANSACTIONS],
    }),
    createTransactionNote: builder.mutation<void, { transactionId: string; note: string }>({
      query: ({ transactionId, note }) => ({
        url: `/transactions/${transactionId}/notes`,
        method: "POST",
        body: { note },
      }),
      invalidatesTags: [TRANSACTIONS],
    }),

    attachTransactionTags: builder.mutation({
      query: (body) => ({
        url: "/transactions/attach-tags",
        method: "POST",
        body,
      }),
      invalidatesTags: [TRANSACTIONS],
    }),

    getTransactionHistory: builder.query({
      query: (transactionId: string) => ({
        url: `/transactions/${transactionId}/state-history`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data != null ? response : { data: response };
      },
      providesTags: [TRANSACTIONS],
    }),

    getTransactionMonitoring: builder.query({
      query: (transactionId: string) => ({
        url: `/sumsub/get-kyt-transaction/?transactionId=${transactionId}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data != null ? response : { data: response };
      },
      providesTags: [TRANSACTIONS],
    }),

    getTransactionsGraphData: builder.query({
      query: (type: string) => ({
        url: `/dashboard/graphs?type=${type}`,
        method: "GET",
      }),
      providesTags: [TRANSACTIONS],
    }),
    getTransactionsWidgetsData: builder.query({
      query: (type: string) => ({
        url: `/dashboard/widgets?type=${type}`,
        method: "GET",
      }),
      providesTags: [TRANSACTIONS],
    }),

    postTransactionAdminCreditDebit: builder.mutation({
      query: (body: any) => ({
        url: "/transactions/admin-credit-debit",
        method: "POST",
        body,
      }),
      invalidatesTags: [TRANSACTIONS],
    }),
  }),

});

export const {
  useGetTransactionsQuery,
  useGetTransactionByIdQuery,
  useGetTransactionDownloadQuery,
  useLazyGetTransactionDownloadQuery,
  useGetReceivablesTransactionsQuery,
  useGetReceivablesTransactionsDownloadQuery,
  useLazyGetReceivablesTransactionsDownloadQuery,
  useGetTransactionDownloadPdfQuery,
  useLazyGetTransactionDownloadPdfQuery,
  useGetTransactionNotesQuery,
  useCreateTransactionNoteMutation,
  useAttachTransactionTagsMutation,
  useExecuteTransactionActionMutation,
  useGetTransactionHistoryQuery,
  useGetTransactionMonitoringQuery,
  useGetTransactionsGraphDataQuery,
  useGetTransactionsWidgetsDataQuery,
  usePostTransactionAdminCreditDebitMutation,
} = transactionsAPI;
