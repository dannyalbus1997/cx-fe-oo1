import { baseAPI } from "@root/services/base-api";
import { AGREEMENT_AND_OFFER_LETTER } from "@root/services/tags";

export const agreementAndOfferLetterAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAgreementAndOfferLetter: builder.query({
      query: (params: any) => ({
        url: `/home/account-fee-recommendations`,
        method: "GET",
        params,
      }),
      providesTags: [AGREEMENT_AND_OFFER_LETTER],
    }),
    putAgreementAndOfferLetter: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `/home/account-fee-recommendations/${id}/sign`,
        method: "PUT",
      }),
      invalidatesTags: [AGREEMENT_AND_OFFER_LETTER],
    }),
  }),
});

export const {
  useGetAgreementAndOfferLetterQuery,
  usePutAgreementAndOfferLetterMutation,
} = agreementAndOfferLetterAPI;
