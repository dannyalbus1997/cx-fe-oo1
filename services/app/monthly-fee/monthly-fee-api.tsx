import { baseAPI } from "@root/services/base-api";
import { MONTHLY_FEES } from "@root/services/tags";

export interface MonthlyFeeData {
  accountId: string;
  accountCreatedAt: string;
  monthlyFeeEnabled: boolean;
  monthlyFee: number | null;
  monthlyFeeDeductedAt: string | null;
  upcomingMonthlyFeeChargeDate: string;
  currency?: string;
}

export interface ToggleMonthlyFeePayload {
  accountId: string;
  enabled: boolean;
}

export interface UpdateMonthlyFeePayload {
  accountId: string;
  monthlyFee: number;
}

export const monthlyFeeAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    // Get monthly fee for an account
    getMonthlyFeeByAccount: builder.query<MonthlyFeeData, string>({
      query: (accountId: string) => ({
        url: `monthly-fee/account/${accountId}`,
        method: "GET",
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: [MONTHLY_FEES],
    }),

    // Toggle monthly fee on/off
    toggleMonthlyFee: builder.mutation<any, ToggleMonthlyFeePayload>({
      query: (body: ToggleMonthlyFeePayload) => ({
        url: "monthly-fee/toggle",
        method: "PUT",
        body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: [MONTHLY_FEES],
    }),

    // Update monthly fee amount
    updateMonthlyFee: builder.mutation<any, UpdateMonthlyFeePayload>({
      query: (body: UpdateMonthlyFeePayload) => ({
        url: "monthly-fee",
        method: "PUT",
        body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: [MONTHLY_FEES],
    }),
  }),
});

export const {
  useGetMonthlyFeeByAccountQuery,
  useToggleMonthlyFeeMutation,
  useUpdateMonthlyFeeMutation,
} = monthlyFeeAPI;
