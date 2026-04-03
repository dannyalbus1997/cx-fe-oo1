import type {
  CryptoBeneficiary,
  CryptoBeneficiariesResponse,
  CryptoWalletAccount,
} from "../../sections/app/beneficiaries/crypto/crypto-beneficiary.interface";
import { baseAPI } from "../base-api";
import { CRYPTO_BENEFICIARIES } from "../tags";

export const cryptoBeneficiariesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getCryptoBeneficiaries: builder.query<
      CryptoBeneficiariesResponse,
      {
        limit?: number;
        offset?: number;
        meta?: boolean;
        search?: string;
        beneficiaryName?: string;
        coin?: string;
        network?: string;
        createdAt?: string;
      }
    >({
      query: ({ limit = 10, offset = 0, meta = true, search, beneficiaryName, coin, network, createdAt } = {}) => ({
        url: "crypto-beneficiaries",
        method: "GET",
        params: {
          limit,
          offset,
          meta,
          ...(search && { search }),
          ...(beneficiaryName && { beneficiaryName }),
          ...(coin && { coin }),
          ...(network && { network }),
          ...(createdAt && { createdAt }),
        },
      }),
      transformResponse: (response: CryptoBeneficiariesResponse) => {
        return response;
      },
      providesTags: [CRYPTO_BENEFICIARIES],
    }),

    getCryptoWalletById: builder.query<any, { id: string }>({
      query: ({ id }) => ({
        url: `crypto-beneficiaries/wallets/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, { id }) => [
        { type: CRYPTO_BENEFICIARIES, id },
      ],
    }),

    addCryptoBeneficiary: builder.mutation<CryptoBeneficiary, FormData>({
      query: (formData) => ({
        url: "crypto-beneficiaries",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [CRYPTO_BENEFICIARIES],
    }),

    deleteCryptoBeneficiary: builder.mutation<
      { message: string; success: boolean },
      { id: string }
    >({
      query: ({ id }) => ({
        url: `crypto-beneficiaries/wallets/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [CRYPTO_BENEFICIARIES],
    }),

    patchCryptoBeneficiary: builder.mutation<
      { message: string; success: boolean },
      { id: string; body: FormData }
    >({
      query: ({ id, body }) => ({
        url: `crypto-beneficiaries/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [CRYPTO_BENEFICIARIES],
    }),
  }),
});

export const {
  useGetCryptoBeneficiariesQuery,
  useLazyGetCryptoBeneficiariesQuery,
  useGetCryptoWalletByIdQuery,
  useLazyGetCryptoWalletByIdQuery,
  useAddCryptoBeneficiaryMutation,
  useDeleteCryptoBeneficiaryMutation,
  usePatchCryptoBeneficiaryMutation,
} = cryptoBeneficiariesAPI;
