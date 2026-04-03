import { baseAPI } from "../base-api";
import { SUMSUB } from "../tags";


export const sumsubAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getApplicantDocuments: builder.query({
      query: (applicantId: string) => ({
        url: `/sumsub/applicant-documents?applicantId=${applicantId}`,
        method: "GET",
      }),
      providesTags: [SUMSUB],
    }),

    getApplicantData: builder.query({
      query: (applicantId: string) => ({
        url: `/sumsub/applicant-data?applicantId=${applicantId}`,
        method: "GET",
      }),
      providesTags: [SUMSUB],
    }),

    getApplicantDocumentPreview: builder.query({
      query: ({ inspectionId, previewId }: { inspectionId: string, previewId: string }) => ({
        url: `/sumsub/view-document?inspectionId=${inspectionId}&fileId=${previewId}`,
        method: "GET",
      }),
      providesTags: [SUMSUB],
    }),
    getSumsubVerificationHistory: builder.query({
      query: (userId: string) => ({
        url: `/sumsub/verification-history?userId=${userId}`,
        method: "GET",
      }),
      providesTags: [SUMSUB],
    }),
  }),
});

export const {
  useGetApplicantDocumentsQuery,
  useGetApplicantDataQuery,
  useLazyGetApplicantDataQuery,
  useGetApplicantDocumentPreviewQuery,
  useGetSumsubVerificationHistoryQuery,
} = sumsubAPI;

