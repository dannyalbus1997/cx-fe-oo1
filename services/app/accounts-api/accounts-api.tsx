import { baseAPI } from "../../base-api";
import { ACCOUNTS } from "../../tags";

export const accountsAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAccountsGraphData: builder.query({
      query: (type: string) => ({
        url: `/dashboard/graphs?type=${type}`,
        method: "GET",
      }),
      providesTags: [ACCOUNTS],
    }),
    getAccountsWidgetsData: builder.query({
      query: (type: string) => ({
        url: `/dashboard/widgets?type=${type}`,

        method: "GET",
      }),
      providesTags: [ACCOUNTS],
    }),

    getAccountCompanies: builder.query({
      query: (params: any) => ({
        url: `/Companies`,
        method: "GET",
        params,
      }),
      providesTags: [ACCOUNTS],
    }),

    // GET /Companies/download?format=excel
    downloadCompanies: builder.query<Blob, Record<string, any>>({
      query: (params) => ({
        url: `/Companies/download`,
        method: "GET",
        params,
        // Return a Blob so we can trigger a file download on the client
        responseHandler: (response) => response.blob(),
      }),
    }),

    getCompanyById: builder.query({
      query: (id: string) => ({
        url: `/Companies/${id}`,
        method: "GET",
      }),
      providesTags: [ACCOUNTS],
    }),

       updateCompanyDetails: builder.mutation({
      query: (body: any) => ({
        url: `/Companies/company-information/${body.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),



    getCheckList: builder.query({
      query: () => ({
        url: `/dashboard/checklist`,
        method: "GET",
      }),
      providesTags: [ACCOUNTS],
    }),
    updateCheckList: builder.mutation({
      query: (body: any) => ({
        url: `/dashboard/checklist`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    updateApplicantStatus: builder.mutation({
      query: (body: any) => ({
        url: `/dashboard/update-applicant-status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    postApprovedSumsubStatus: builder.mutation({
      query: (body: any) => ({
        url: `/sumsub/approved-status`,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    postRejectedSumsubStatus: builder.mutation({
      query: (body: any) => ({
        url: `/sumsub/rejected-status`,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    postReverificationRequiredSumsubStatus: builder.mutation({
      query: (body: any) => ({
        url: `/sumsub/document-requested`,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    postRestartVerification: builder.mutation({
      query: (body: { userId: string }) => ({
        url: `/sumsub/restart-verification`,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
    downloadCompanyOnboardingData: builder.query<Blob, { companyId: string; format: string }>({
      query: (params) => ({
        url: `/dashboard/download`,
        method: "GET",
        params: {
          companyId: params.companyId,
          format: params.format,
        },
        responseHandler: (response) => response.blob(),
      }),
    }),


    getAssociatedParties: builder.query({
      query: (params: any) => ({
        url: `/associate-party`,
        method: "GET",
        params,
      }),
      providesTags: [ACCOUNTS],
    }),

    addAssociatedParty: builder.mutation({
      query: (body: any) => ({
        url: `/associate-party`,
        method: "POST",
        body,
      }),
      invalidatesTags: [ACCOUNTS],
    }),

    deleteAssociatedParty: builder.mutation({
      query: (params: { companyApplicantId : string , beneficiaryId: string }) => ({
        url: `/associate-party`,
        method: "DELETE",
        params,
      }),
      invalidatesTags: [ACCOUNTS],
    }),
  }),
});

export const {
  useGetAccountsGraphDataQuery,
  useLazyGetAccountsGraphDataQuery,
  useGetAccountsWidgetsDataQuery,
  useLazyGetAccountsWidgetsDataQuery,
  useGetAccountCompaniesQuery,
  useLazyGetAccountCompaniesQuery,
  useGetCompanyByIdQuery,
  useLazyGetCompanyByIdQuery,
  useDownloadCompaniesQuery,
  useLazyDownloadCompaniesQuery,
  useGetCheckListQuery,
  useLazyGetCheckListQuery,
  useUpdateApplicantStatusMutation,
  usePostApprovedSumsubStatusMutation,
  usePostRejectedSumsubStatusMutation,
  usePostReverificationRequiredSumsubStatusMutation,
  usePostRestartVerificationMutation,
  useUpdateCompanyDetailsMutation,
  useDownloadCompanyOnboardingDataQuery,
  useLazyDownloadCompanyOnboardingDataQuery,

  useGetAssociatedPartiesQuery,
  useLazyGetAssociatedPartiesQuery,

  useAddAssociatedPartyMutation,
  useDeleteAssociatedPartyMutation,
} = accountsAPI;
