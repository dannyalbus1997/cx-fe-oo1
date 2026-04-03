import { API_ENDPOINTS } from "@root/constants/api-endpoints";
import { baseAPI } from "@services/base-api";

type GetStatementParams = {
  accountId: string;
  startDate: string;
  endDate: string;
};

const statementsApi = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getStatement: builder.query<any, GetStatementParams>({
      query: ({ accountId, startDate, endDate }) => ({
        url: API_ENDPOINTS.STATEMENTS.GET_STATEMENT,
        method: "GET",
        params: {
          accountId,
          startDate,
          endDate,
        },
      }),
      transformResponse: (response: any) => response?.data ?? response,
    }),
  }),
});

export const { useGetStatementQuery } = statementsApi;

