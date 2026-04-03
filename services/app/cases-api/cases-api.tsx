import { baseAPI } from "@root/services/base-api";
import { CASES } from "@root/services/tags";

export interface CaseStatusCounts {
  Open: number;
  "In Progress": number;
  Blocked: number;
  Closed: number;
}

export interface CaseMonthlyGraphItem {
  month: string;
  count: number;
}

export interface CaseStatisticsResponse {
  data: {
    statusCounts: CaseStatusCounts;
    monthlyGraph: CaseMonthlyGraphItem[];
  };
  message: string;
  errors: unknown;
}

export interface GetCasesArgs {
  params: {
    limit: number;
    offset: number;
    search?: string;
    status?: string;
    assignedTo?: string;
    caseType?: string;
    from?: string;
    to?: string;
  };
}

/** Single case document from GET /cases/:id */
export interface CaseDocument {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  url: string | null;
  entityType: string;
  entityId: string;
  documentType: string;
  uploadedBy: string;
  status: string;
  reason: string | null;
  approvedBy: string | null;
}

/** Case details response from GET /cases/:id */
export interface CaseDetailsData {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  title: string;
  caseType: string;
  description: string;
  status: string;
  assignedTo: string | null;
  companyId: string;
  nextFollowupDate: string | null;
  nextFollowupRemarks: string | null;
  reason: string | null;
  caseId: string;
  clientId: string | null;
  isShared: boolean;
  assignedUser: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  } | null;
  company: { id: string; name: string };
  transactionIds: string[];
  transactions: any[];
  documents: CaseDocument[];
  notes: any[];
}

export interface CaseDetailsResponse {
  data: CaseDetailsData;
  message: string;
  errors: unknown;
}

/** PATCH /cases/:id body (all optional) */
export interface UpdateCaseBody {
  title?: string;
  description?: string;
  status?: string;
  assignedTo?: string | null;
  reason?: string;
  nextFollowupDate?: string;
  nextFollowupRemarks?: string;
}

export interface UpdateCaseArgs {
  id: string;
  body: UpdateCaseBody;
}

/** Single note from GET /cases/:id/notes */
export interface CaseNoteEntry {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  note: string;
  caseId: string;
  createdBy: string;
  creator: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

export interface CaseNotesMeta {
  total: number;
  limit: number;
  offset: number;
}

export interface CaseNotesResponse {
  data: {
    records: CaseNoteEntry[];
    meta: CaseNotesMeta;
  };
  message: string;
  errors: unknown;
}

export interface GetCaseNotesArgs {
  id: string;
  params: {
    limit: number;
    offset: number;
    search?: string;
  };
}

/** Single entry from GET /cases/:id/history */
export interface CaseHistoryEntry {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  caseId: string;
  companyId: string;
  createdBy: string;
  email: string;
  historyType: string;
  activity: string;
  reason: string;
  createdByName: string;
}

export interface CaseHistoryMeta {
  page: number;
  pages: number;
  limit: number;
  total: number;
}

export interface CaseHistoryResponse {
  data: {
    history: CaseHistoryEntry[];
    meta: CaseHistoryMeta;
  };
  message: string;
  errors: unknown;
}

export interface GetCaseHistoryArgs {
  id: string;
  params: {
    limit: number;
    offset: number;
    search?: string;
  };
}

export const casesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getCaseStatistics: builder.query<CaseStatisticsResponse["data"], void>({
      query: () => ({
        url: "cases/statistics",
        method: "GET",
      }),
      transformResponse: (response: CaseStatisticsResponse) => response?.data ?? response,
      providesTags: [CASES],
    }),
    getCases: builder.query<any, GetCasesArgs>({
      query: ({ params }) => ({
        url: "cases",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => response?.data ?? response,
      providesTags: [CASES],
    }),
    getCaseById: builder.query<CaseDetailsData, string>({
      query: (id) => ({
        url: `cases/${id}`,
        method: "GET",
      }),
      transformResponse: (response: CaseDetailsResponse) => response?.data ?? response,
      providesTags: (result, _err, id) =>
        result ? [{ type: CASES, id }, CASES] : [CASES],
    }),
    getCaseHistory: builder.query<
      CaseHistoryResponse["data"],
      GetCaseHistoryArgs
    >({
      query: ({ id, params }) => ({
        url: `cases/${id}/history`,
        method: "GET",
        params,
      }),
      transformResponse: (response: CaseHistoryResponse) => response?.data ?? response,
      providesTags: (result, _err, { id }) =>
        result ? [{ type: CASES, id }, CASES] : [CASES],
    }),
    getCaseNotes: builder.query<CaseNotesResponse["data"], GetCaseNotesArgs>({
      query: ({ id, params }) => ({
        url: `cases/${id}/notes`,
        method: "GET",
        params,
      }),
      transformResponse: (response: CaseNotesResponse) => response?.data ?? response,
      providesTags: (result, _err, { id }) =>
        result ? [{ type: CASES, id }, CASES] : [CASES],
    }),
    downloadCases: builder.query<Blob, Record<string, any>>({
      query: (params) => ({
        url: "cases",
        method: "GET",
        params,
        responseHandler: async (response) =>
          response.ok ? await response.blob() : await response.json(),
      }),
    }),
    addCase: builder.mutation<any, FormData>({
      query: (body) => ({
        url: "cases",
        method: "POST",
        body,
      }),
      invalidatesTags: [CASES],
    }),
    updateCase: builder.mutation<unknown, UpdateCaseArgs>({
      query: ({ id, body }) => ({
        url: `cases/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [CASES],
    }),
    addCaseNote: builder.mutation<unknown, { id: string; note: string }>({
      query: ({ id, note }) => ({
        url: `cases/${id}/notes`,
        method: "POST",
        body: { note },
      }),
      invalidatesTags: [CASES],
    }),
    addTransactionsToCase: builder.mutation<
      unknown,
      { caseId: string; transactionIds: string[] }
    >({
      query: ({ caseId, transactionIds }) => ({
        url: `cases/${caseId}/transactions`,
        method: "POST",
        body: { transactionIds },
      }),
      invalidatesTags: [CASES],
    }),
  }),
});

export const {
  useGetCaseStatisticsQuery,
  useGetCasesQuery,
  useGetCaseByIdQuery,
  useGetCaseHistoryQuery,
  useGetCaseNotesQuery,
  useAddCaseMutation,
  useUpdateCaseMutation,
  useAddCaseNoteMutation,
  useAddTransactionsToCaseMutation,
  useLazyDownloadCasesQuery,
} = casesAPI;
