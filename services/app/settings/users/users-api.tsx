import { baseAPI } from "../../../base-api";
import { USERS } from "../../../tags";

type UsersQueryArgs = {
  params?: Record<string, any>;
};

export const usersAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getUsers: builder.query<any, UsersQueryArgs>({
      query: ({ params }: UsersQueryArgs = {}) => ({
        url: "users",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data ? response : { data: response as any, message: "", errors: null };
      },
      providesTags: [USERS],
    }),
    updateUserStatus: builder.mutation<any, { id: string; isActive: boolean }>({
      query: ({ id, isActive }) => ({
        url: `users/${id}`,
        method: "PATCH",
        body: {
          isActive,
        },
      }),
      invalidatesTags: [USERS],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useLazyGetUsersQuery,
  useUpdateUserStatusMutation,
} = usersAPI;


