import { baseAPI } from "@services/base-api";
import { ACCOUNTS_CRYPTO } from "@root/services/tags";
import { API_ENDPOINTS } from "@root/constants/api-endpoints";

const accountsCryptoAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getCryptoWallets: builder.query<any, { companyId: string; networks?: string }>({
      query: ({ companyId, networks }) => ({
        url: API_ENDPOINTS?.CRYPTO_WALLETS?.GET_CRYPTO_WALLETS,
        method: "GET",
        params: {
          companyId,
          ...(networks ? { networks } : {}),
        },
      }),
      providesTags: [ACCOUNTS_CRYPTO],
    }),

    getCryptoWalletRequests: builder.query({
      query: (params) => ({
        url: API_ENDPOINTS?.ACCOUNTS_CRYPTO?.GET_ACCOUNTS_CRYPTO,
        method: "GET",
        params,
      }),
      providesTags: [ACCOUNTS_CRYPTO],
    }),
    requestPostCryptoWallet: builder.mutation({
      query: (body) => ({
        url: API_ENDPOINTS?.ACCOUNTS_CRYPTO?.POST_ACCOUNTS_CRYPTO,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS_CRYPTO],
    }),
    updateCryptoWalletRequestStatus: builder.mutation({
      query: ({ id, body }) => ({
        url: API_ENDPOINTS?.ACCOUNTS_CRYPTO?.UPDATE_ACCOUNTS_CRYPTO_STATUS?.replace(
          "{id}",
          String(id)
        ),
        method: "PATCH",
        body,
      }),
      invalidatesTags: [ACCOUNTS_CRYPTO],
    }),
    updateCryptoWalletStatus: builder.mutation({
      query: (body) => ({
        url: API_ENDPOINTS?.CRYPTO_WALLETS?.UPDATE_CRYPTO_WALLET_STATUS,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [ACCOUNTS_CRYPTO],
    }),
  }),
});

export const {
  useGetCryptoWalletsQuery,
  useRequestPostCryptoWalletMutation,
  useUpdateCryptoWalletRequestStatusMutation,
  useUpdateCryptoWalletStatusMutation,
  useGetCryptoWalletRequestsQuery,
} = accountsCryptoAPI;
