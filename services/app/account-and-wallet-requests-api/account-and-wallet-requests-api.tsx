import { baseAPI } from "@root/services/base-api";
import { ACCOUNT_REQUESTS } from "@root/services/tags";

// TypeScript interfaces for API response
export interface Currency {
  code: string;
  name: string;
  symbol: string;
  type: "FX" | "CRYPTO";
}

export interface AccountRequestRecord {
  id: string;
  requestId: string;
  clientId?: string;
  companyId: string;
  requestedBy: string;
  clientName: string;
  companyName: string;
  currencyCode: string;
  currencyType: "FX" | "CRYPTO";
  currency: Currency;
  country: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  notes: string;
  rejectionReason: string;
  submittedOn: string; // ISO 8601 timestamp
  approvalRejectionDate: string | null; // ISO 8601 timestamp or null
  createdAt: string; // ISO 8601 timestamp
}

export interface AccountRequestsMeta {
  page: number;
  pages: number;
  limit: number;
  total: number;
}

export interface AccountRequestsResponse {
  data: {
    records: AccountRequestRecord[];
    meta: AccountRequestsMeta;
  };
  message: string;
  errors: null | any;
}

export interface GetAccountRequestsParams {
  limit?: number;
  offset?: number;
  search?: string;
  companyId?: string;
  status?: "PENDING" | "APPROVED" | "REJECTED";
  currencyCode?: string;
  currencyType?: "FX" | "CRYPTO";
  submittedOnFrom?: string; // YYYY-MM-DD
  submittedOnTo?: string; // YYYY-MM-DD
  approvalRejectionDateFrom?: string; // YYYY-MM-DD
  approvalRejectionDateTo?: string; // YYYY-MM-DD
}

/** Monthly account activity for graph (total, pending, rejected, approved). */
export interface AccountActivityGraphItem {
  month: string;
  total: number;
  pending: number;
  rejected: number;
  approved: number;
}

export interface AccountActivityGraphResponse {
  rejected?: number;
  approved?: number;
  data: AccountActivityGraphItem[];
  message?: string;
  errors?: string[] | null;
}

/** Account request stats: total, pending, rejected, approved. */
export interface AccountStatsData {
  total: number;
  pending: number;
  rejected: number;
  approved: number;
}

export interface AccountStatsResponse {
  data: AccountStatsData | null;
  message?: string;
  errors?: string[] | null;
}

export const accountAndWalletRequestsAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAccountRequests: builder.query<AccountRequestsResponse, GetAccountRequestsParams>({
      query: (params) => ({
        url: "/accounts/requests/super-admin",
        method: "GET",
        params: {
          limit: params.limit ?? 10,
          offset: params.offset ?? 0,
          ...(params.search && { search: params.search }),
          ...(params.companyId && { companyId: params.companyId }),
          ...(params.status && { status: params.status }),
          ...(params.currencyCode && { currencyCode: params.currencyCode }),
          ...(params.currencyType && { currencyType: params.currencyType }),
          ...(params.submittedOnFrom && { submittedOnFrom: params.submittedOnFrom }),
          ...(params.submittedOnTo && { submittedOnTo: params.submittedOnTo }),
          ...(params.approvalRejectionDateFrom && {
            approvalRejectionDateFrom: params.approvalRejectionDateFrom,
          }),
          ...(params.approvalRejectionDateTo && {
            approvalRejectionDateTo: params.approvalRejectionDateTo,
          }),
        },
      }),
      transformResponse: (response: any) => {
        // Ensure consistent response structure
        return response?.data
          ? response
          : {
              data: {
                records: response?.records || [],
                meta: response?.meta || {
                  page: 1,
                  pages: 1,
                  limit: 10,
                  total: 0,
                },
              },
              message: response?.message || "Account requests fetched successfully",
              errors: response?.errors || null,
            };
      },
      providesTags: [ACCOUNT_REQUESTS],
    }),

    approveAccountRequest: builder.mutation<
      { data: { id: string; status: string }; message: string; errors: null },
      string
    >({
      query: (id) => ({
        url: `/accounts/requests/${id}/approve`,
        method: "PATCH",
      }),
      invalidatesTags: [ACCOUNT_REQUESTS],
    }),

    rejectAccountRequest: builder.mutation<
      { data: unknown; message: string; errors: null },
      { id: string; rejectionReason: string }
    >({
      query: ({ id, rejectionReason }) => ({
        url: `/accounts/requests/${id}/reject`,
        method: "PATCH",
        body: { rejectionReason },
      }),
      invalidatesTags: [ACCOUNT_REQUESTS],
    }),

    getAccountActivityGraph: builder.query<AccountActivityGraphResponse, void>({
      query: () => ({
        url: "/accounts/super-admin/graph",
        method: "GET",
      }),
      transformResponse: (response: any) => {
        const raw = response?.data ?? response;
        let items: AccountActivityGraphItem[] = [];

        if (Array.isArray(raw)) {
          items = raw.map((item: any) => ({
            month: String(item?.month ?? ""),
            total: Number(item?.total) ?? 0,
            pending: Number(item?.pending) ?? 0,
            rejected: Number(item?.rejected) ?? 0,
            approved: Number(item?.approved) ?? 0,
          }));
        } else if (Array.isArray(raw?.data)) {
          items = raw.data.map((item: any) => ({
            month: String(item?.month ?? ""),
            total: Number(item?.total) ?? 0,
            pending: Number(item?.pending) ?? 0,
            rejected: Number(item?.rejected) ?? 0,
            approved: Number(item?.approved) ?? 0,
          }));
        }

        return {
          rejected: Number(response?.rejected) ?? 0,
          approved: Number(response?.approved) ?? 0,
          data: items,
          message: response?.message,
          errors: response?.errors ?? null,
        };
      },
      providesTags: [ACCOUNT_REQUESTS],
    }),

    getAccountStats: builder.query<AccountStatsResponse, void>({
      query: () => ({
        url: "/accounts/super-admin/stats",
        method: "GET",
      }),
      transformResponse: (response: any) => {
        const raw = response?.data ?? response;
        if (!raw || typeof raw !== "object") {
          return { data: null, message: response?.message, errors: response?.errors ?? null };
        }
        const data: AccountStatsData = {
          total: Number(raw.total) || 0,
          pending: Number(raw.pending) || 0,
          rejected: Number(raw.rejected) || 0,
          approved: Number(raw.approved) || 0,
        };
        return {
          data,
          message: response?.message,
          errors: response?.errors ?? null,
        };
      },
      providesTags: [ACCOUNT_REQUESTS],
    }),
  }),
});

export const {
  useGetAccountRequestsQuery,
  useLazyGetAccountRequestsQuery,
  useApproveAccountRequestMutation,
  useRejectAccountRequestMutation,
  useGetAccountActivityGraphQuery,
  useGetAccountStatsQuery,
} = accountAndWalletRequestsAPI;
