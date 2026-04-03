import { baseAPI } from "@services/base-api";
import { CRYPTO_WALLETS } from "@root/services/tags";
import { API_ENDPOINTS } from "@root/constants/api-endpoints";

const cryptoWalletsAPI = baseAPI.injectEndpoints({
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
      providesTags: [CRYPTO_WALLETS],
    }),
    postCryptoWallet: builder.mutation({
      query: (body) => ({
        url: API_ENDPOINTS?.CRYPTO_WALLETS?.POST_CRYPTO_WALLET,
        method: "POST",
        body,
      }),
      invalidatesTags: [CRYPTO_WALLETS],
    }),
    updateCryptoWalletStatus: builder.mutation({
      query: (body) => ({
        url: API_ENDPOINTS?.CRYPTO_WALLETS?.UPDATE_CRYPTO_WALLET_STATUS,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [CRYPTO_WALLETS],
    }),
  }),
});

export const {
  useGetCryptoWalletsQuery,
  usePostCryptoWalletMutation,
  useUpdateCryptoWalletStatusMutation,
} = cryptoWalletsAPI;