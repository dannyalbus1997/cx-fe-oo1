import { baseAPI } from '@services/base-api';
import { API_ENDPOINTS } from '@root/constants/api-endpoints';
import { ACCOUNT_FEE_RECOMMENDATIONS } from '@services/tags';

const homeAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getHomeData: builder.query({
            query: (params) => ({
                url: `${API_ENDPOINTS?.HOME?.GET_HOME}`,
                method: 'GET',
                params,
            }),
        }),

        getActivityLog: builder.query({
            query: (params) => ({
                url: `${API_ENDPOINTS?.HOME?.GET_ACTIVITY_LOG}`,
                method: 'GET',
                params,
            }),
        }),

        getAccountFeeRecommendations: builder.query({
            query: (params) => ({
                url: `${API_ENDPOINTS?.HOME?.GET_ACCOUNT_FEE_RECOMMENDATIONS}`,
                method: 'GET',
                params,
            }),
            providesTags: [ACCOUNT_FEE_RECOMMENDATIONS],
        }),

        createAccountFeeRecommendation: builder.mutation({
            query: (body) => ({
                url: `${API_ENDPOINTS?.HOME?.POST_ACCOUNT_FEE_RECOMMENDATIONS}`,
                method: 'POST',
                body,
            }),
            invalidatesTags: [ACCOUNT_FEE_RECOMMENDATIONS],
        }),

        deleteAccountFeeRecommendation: builder.mutation({
            query: (id) => ({
                url: `${API_ENDPOINTS?.HOME?.DELETE_ACCOUNT_FEE_RECOMMENDATIONS}`.replace('{id}', id),
                method: 'DELETE',
            }),
            invalidatesTags: [ACCOUNT_FEE_RECOMMENDATIONS],
        }),

        getAccountFeeRecommendationById: builder.query({
            query: (arg) => {
                const id = arg?.id ?? '';
                const companyId = arg?.companyId;
                const path = API_ENDPOINTS?.HOME?.GET_ACCOUNT_FEE_RECOMMENDATION_BY_ID ?? '';
                return {
                    url: path.replace('{id}', id),
                    method: 'GET' as const,
                    params: companyId != null ? { companyId } : undefined,
                };
            },
            providesTags: [ACCOUNT_FEE_RECOMMENDATIONS],
        }),

        updateAccountFeeRecommendation: builder.mutation({
            query: ({ id }: { id: string }) => ({
                url: (API_ENDPOINTS?.HOME?.PUT_ACCOUNT_FEE_RECOMMENDATION ?? '').replace('{id}', id),
                method: 'PUT',
            }),
            invalidatesTags: [ACCOUNT_FEE_RECOMMENDATIONS],
        }),
    }),
});

export const {
    useGetHomeDataQuery,
    useGetActivityLogQuery,
    useGetAccountFeeRecommendationsQuery,
    useGetAccountFeeRecommendationByIdQuery,
    useCreateAccountFeeRecommendationMutation,
    useUpdateAccountFeeRecommendationMutation,
    useDeleteAccountFeeRecommendationMutation,
} = homeAPI;