import { baseAPI } from "./base-api";
import { ROLES } from "./tags";

export const roleAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addRole: builder.mutation({
      query: (role) => ({
        url: "/roles",
        method: "POST",
        body: role,
      }),
      invalidatesTags: [ROLES],
    }),

    getRoles: builder.query({
      query: (params = {}) => {
        const queryParams = new URLSearchParams();
        
        Object.entries(params).forEach(([key, value]) => {
          if (value != null && value !== "") {
            queryParams.append(key, String(value));
          }
        });
        
        const queryString = queryParams.toString();
        return {
          url: `/roles${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: [ROLES],
    }),
    getRoleById: builder.query({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "GET",
      }),
      providesTags: [ROLES],
    }),
    updateRole: builder.mutation({
      query: (role) => ({
        url: `/roles/${role.id}`,
        method: "PATCH",
        body: role,
      }),
      invalidatesTags: [ROLES],
    }),
    deleteRole: builder.mutation({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [ROLES],
    }),

    getRolePermissions: builder.query({
      query: (id) => ({
        url: `/roles/user/${id}/permissions`,
        method: "GET",
      }),
      providesTags: [ROLES],
    }),
  }),
});

export const {
  useAddRoleMutation,
  useGetRolesQuery,
  useGetRoleByIdQuery,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetRolePermissionsQuery,
} = roleAPI;
