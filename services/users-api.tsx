import { baseAPI } from "./base-api";
import { USERS } from "./tags";

export const usersAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addUser: builder.mutation({
      query: (body: any) => ({
        url: "users",
        method: "POST",
        body,
      }),
      invalidatesTags: [USERS],
    }),
    getRoles: builder.query({
      query: (params: { queryString: string }) => {
        if (!params.queryString || params.queryString.trim() === "") {
          throw new Error("Query string is required");
        }
        
        return {
          url: `roles?${params.queryString}`,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        const records = response?.data?.records;
        if (Array.isArray(records)) {
          return records;
        }
        if (Array.isArray(response?.records)) {
          return response.records;
        }
        if (Array.isArray(response)) {
          return response;
        }
        return [];
      },
    }),
    getUserById: builder.query({
      query: (id: string) => ({
        url: `users/${id}`,
        method: "GET",
      }),
      transformResponse: (response: any) => {
        return response?.data || response;
      },
      providesTags: (result: any, error: any, id: string) => [{ type: USERS, id }],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...body }: { id: string; [key: string]: any }) => ({
        url: `users/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result: any, error: any, { id }: { id: string }) => [{ type: USERS, id }, USERS],
    }),
    downloadUsers: builder.query({
      query: (params: { queryString: string }) => {
        if (!params.queryString || params.queryString.trim() === "") {
          throw new Error("Query string is required");
        }
        
        return {
          url: `users/download?${params.queryString}`,
          method: "GET",
          responseHandler: async (response: Response) => {
            if (response.ok) {
              return await response.blob();
            }
            return await response.json();
          },
        };
      },
    }),
    updatePrimaryContact: builder.mutation({
      query: ({ id, ...body }: { id: string; [key: string]: any }) => ({
        url: `users/primary-contact/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [USERS],
    }),
    
  }),
});

export const { 
  useAddUserMutation, 
  useLazyGetRolesQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useLazyDownloadUsersQuery,
  useUpdatePrimaryContactMutation,
} = usersAPI;
