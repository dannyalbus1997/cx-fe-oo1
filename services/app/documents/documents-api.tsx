import { baseAPI } from "@root/services/base-api";
import { DOCUMENTS } from "@root/services/tags";

export interface GetDocumentsParams {
  limit: number;
  offset: number;
  entityType: string;
  entityId: string;
  search?: string;
}

export interface DocumentRecord {
  id?: string;
  uploadedAt?: string;
  documentName?: string;
  uploadedBy?: string;
  [key: string]: any;
}

export interface DocumentsMeta {
  page: number;
  pages: number;
  limit: number;
  total: number;
}

export interface DocumentsResponse {
  data: {
    records: DocumentRecord[];
    meta: DocumentsMeta;
  };
  message: string;
  errors: null | any;
}

export interface GetDocumentByIdParams {
  id: string;
  entityType: string;
  entityId: string;
}

export interface DocumentUrlResponse {
  data: { url: string };
  message: string;
  errors: null | any;
}

export const documentsAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getDocuments: builder.query<DocumentsResponse, GetDocumentsParams>({
      query: (params) => ({
        url: "/documents",
        method: "GET",
        params: {
          limit: params.limit,
          offset: params.offset,
          entityType: params.entityType,
          entityId: params.entityId,
          ...(params.search ? { search: params.search } : {}),
        },
      }),
      transformResponse: (response: any) => {
        // Handle both { data: {...} } and direct response formats
        return response?.data ? response : { data: response };
      },
      providesTags: [DOCUMENTS],
    }),
    getDocumentById: builder.query<DocumentUrlResponse, GetDocumentByIdParams>({
      query: ({ id, entityType, entityId }) => ({
        url: `/documents/${id}`,
        method: "GET",
        params: { entityType, entityId },
      }),
      transformResponse: (response: any) => {
        return response?.data != null ? response : { data: response };
      },
    }),
    deleteDocument: builder.mutation<void, GetDocumentByIdParams>({
      query: ({ id, entityType, entityId }) => ({
        url: `/documents/${id}`,
        method: "DELETE",
        params: { entityType, entityId },
      }),
      invalidatesTags: [DOCUMENTS],
    }),
    createDocument: builder.mutation<void, FormData>({
      query: (body) => ({
        url: `/documents`,
        method: "POST",
        body,
      }),
      invalidatesTags: [DOCUMENTS],
    }),
  }),
});

export const {
  useGetDocumentsQuery,
  useLazyGetDocumentsQuery,
  useCreateDocumentMutation,
  useDeleteDocumentMutation,
  useLazyGetDocumentByIdQuery,
} = documentsAPI;
