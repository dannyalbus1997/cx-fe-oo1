import { baseAPI } from "./base-api";
import { USER_PROFILE } from "./tags";


export const profileAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    ///// PROFILE /////
    uploadProfileImage: builder.mutation({
      query: (formData: FormData) => ({
        url: "users/upload-profile-image",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [USER_PROFILE],
    }),
    getUserProfile: builder.query({
      query: (id: string) => ({
        url: `users/${id}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        // Handle both { data: UserResponse } and direct UserResponse formats
        return response?.data || response;
      },
      providesTags: [USER_PROFILE],
    }),
    updateUserProfile: builder.mutation({
      query: (body: { id: string; data: any }) => ({
        url: `users/${body.id}`,
        method: "PATCH",
        body: {
          ...body.data,
        },
      }),
      invalidatesTags: [USER_PROFILE],
    }),

    /// SumSub Verification profile ///
    getSumSubVerificationProfile: builder.query({
      query: (id: string) => ({
        url: `sumsub/access-token?userId=${id}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        // Handle both { data: {...} } and direct response formats
        return response?.data || response;
      },
      providesTags: [USER_PROFILE],
    }),
    postSumSubVerificationProfile: builder.mutation({
      query: (userId: string) => ({
        url: `sumsub/restart-verification`,
        method: "POST",
        body: { userId },
      }),
      invalidatesTags: [USER_PROFILE],
    }),


    ///// DOCUMENTS /////
    getDocuments: builder.query({
      // GET /documents: entityType * must be "company" | "transaction" | "case", entityId *
      query: (params:any) => ({
        url: "documents",
        method: "GET",
        params: {
          limit: params.limit,
          offset: params.offset,
          entityType: params.entityType,
          entityId: params.entityId,
          companyId: params.companyId,
          ...(params.search ? { search: params.search } : {}),
        },
      }),
      providesTags: [USER_PROFILE],
    }),
    uploadDocument: builder.mutation({
      // POST /documents: multipart/form-data with files *, entityType *, entityId *
      query: (payload: any) => {
        const { formData, entityType, entityId } = payload;
        formData.append("entityType", entityType);
        formData.append("entityId", entityId);
        return {
          url: "documents",
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: [USER_PROFILE],
    }),
    deleteDocument: builder.mutation({
      query: (id: string) => ({
        url: `documents/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [USER_PROFILE],
    }),
    updateDocument: builder.mutation({
      query: (params: { id: string; data: any; companyId?: string }) => ({
        url: `documents/${params.id}`,
        method: "PATCH",
        params: params.companyId ? { companyId: params.companyId } : undefined,
        body: {
          ...params.data,
        },
      }),
      invalidatesTags: [USER_PROFILE],
    }),
    viewDocument: builder.query<
      { url: string },
      { documentId: string; entityType: string; entityId: string }
    >({
      // GET /documents/{id}?entityType=...&entityId=... (per Swagger)
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append("entityType", params.entityType);
        queryParams.append("entityId", params.entityId);
        return {
          url: `documents/${params.documentId}?${queryParams.toString()}`,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        // Handle both { data: { url: string } } and direct { url: string } formats
        return response?.data || response;
      },
    }),
  }),
});

export const {
  useUploadProfileImageMutation,
  useGetDocumentsQuery,
  useUploadDocumentMutation,
  useDeleteDocumentMutation,
  useUpdateDocumentMutation,
  useUpdateUserProfileMutation,
  useGetUserProfileQuery,
  useLazyViewDocumentQuery,
  useLazyGetSumSubVerificationProfileQuery,
  usePostSumSubVerificationProfileMutation,
} = profileAPI;