import { baseAPI } from "@root/services/base-api";
import { USERS_ACCOUNTS } from "@root/services/tags";
import { createOnQueryStarted } from "@root/utils/helper";
import { API_ENDPOINTS } from "@root/constants/api-endpoints";

export interface AccountServiceProvider {
  id: string;
  name: string;
  code: string;
  isActive: boolean;
  description: string;
}

export interface AccountRecord {
  id: string;
  internalAccountId: string;
  availableBalance: string;
  currencyCode: string;
  bic: string;
  status: string;
  iban: string;
  routingCode: string;
  friendlyName: string;
  bankAccountNumber: string;
  bankAddress?: string;
  createdAt?: string;
  serviceProvider: AccountServiceProvider;
  master: boolean;
  primary: boolean;
}

export interface AccountsSummaryItem {
  currency: string;
  amount: string;
}

export interface AccountsMeta {
  page: number;
  pages: number;
  limit: number;
  total: number;
}

export interface GetSettingsAccountsApiResponse {
  data: {
    records: AccountRecord[];
    summary?: AccountsSummaryItem[];
    meta?: AccountsMeta;
  };
  message: string | null;
  errors: unknown;
}

export interface GetSettingsAccountsParams {
  limit?: number;
  offset?: number;
  meta?: boolean;
}

const settingsAccountsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getSettingsAccounts: builder.query<
      GetSettingsAccountsApiResponse,
      { params?: GetSettingsAccountsParams }
    >({
      query: ({ params }) => ({
        url: API_ENDPOINTS?.SETTINGS_ACCOUNTS?.GET_ACCOUNTS,
        method: "GET",
        params: {
          limit: params?.limit ?? 10,
          offset: params?.offset ?? 0,
          meta: params?.meta ?? false,
        },
      }),
      onQueryStarted: createOnQueryStarted([USERS_ACCOUNTS], baseAPI),
    }),
  }),
});

export const { useGetSettingsAccountsQuery } = settingsAccountsAPI;
