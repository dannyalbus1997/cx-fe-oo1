import { baseAPI } from "../../../base-api";
import { ROLES } from "../../../tags";

type RolesQueryArgs = {
  params?: Record<string, any>;
};

export const rolesAPI = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getRoles: builder.query<any, RolesQueryArgs>({
      query: ({ params }: RolesQueryArgs = {}) => ({
        url: "roles",
        method: "GET",
        params,
      }),
      transformResponse: (response: any) => {
        return response?.data ? response : { data: response as any, message: "", errors: null };
      },
      keepUnusedDataFor: 0,
      providesTags: [ROLES],
    }),
  }),
});

export const {
  useGetRolesQuery,
  useLazyGetRolesQuery,
} = rolesAPI;


