import { baseAPI } from '@services/base-api';;
import { API_ENDPOINTS } from '@root/constants/api-endpoints';
import { createOnQueryStarted } from '@root/utils';
import { COMPANIES, ACCOUNTS } from '@root/services/tags';

const companiesAPI = baseAPI.injectEndpoints({
    endpoints: (builder) => ({
        getCompanyById: builder.query({
            query: (id: string) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.GET_COMPANY_BY_ID}/${id}`,
                method: 'GET',
            }),
        }),

        getCompanyNotes: builder.query({
            query: (params) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.GET_COMPANY_NOTES}`,
                method: 'GET',
                params,
            }),
        }),

        postCompanyNotes: builder.mutation({
            query: (body) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.POST_COMPANY_NOTES}`,
                method: 'POST',
                body,
                onQueryStarted: createOnQueryStarted([COMPANIES], baseAPI),
            }),
        }),

        removeAccountManager: builder.mutation({
            query: (id: string) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.REMOVE_ACCOUNT_MANAGER}`.replace('{id}', id),
                method: 'PATCH',
            }),
            invalidatesTags: [COMPANIES, ACCOUNTS],
        }),

        assignAccountManager: builder.mutation({
            query: (body: { companyId: string; accountManagerId: string; accountManagerReason?: string }) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.ASSIGN_ACCOUNT_MANAGER}`,
                method: 'PATCH',
                body,
            }),
            invalidatesTags: [COMPANIES, ACCOUNTS],
        }),

        getAccountManagers: builder.query({
            query: ({params}) => ({
                url: `${API_ENDPOINTS?.COMPANIES?.GET_ACCOUNT_MANAGERS}`,
                method: 'GET',
                params,
            }),
        }),
    }),
});

export const {
    useGetCompanyByIdQuery,
    useGetCompanyNotesQuery,
    usePostCompanyNotesMutation,
    useRemoveAccountManagerMutation,
    useAssignAccountManagerMutation,
    useGetAccountManagersQuery,
    useLazyGetAccountManagersQuery,
} = companiesAPI;