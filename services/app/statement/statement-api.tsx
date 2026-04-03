import { baseAPI } from "@root/services/base-api";
import { STATEMENTS } from "@root/services/tags";

export interface DownloadStatementParams {
  accountId: string;
  startDate: string; // YYYY-MM-DD format
  endDate: string;   // YYYY-MM-DD format
  format: "pdf" | "csv" | "xlsx";
  filename: string; 
}

export const statementAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    // Download statement (returns file)
    downloadStatement: builder.query<Blob, DownloadStatementParams>({
      query: ({ accountId, startDate, endDate, format, filename }) => ({
        url: "statement/download",
        method: "GET",
        params: {
          accountId,
          startDate,
          endDate,
          format,
          filename,
        },
        responseHandler: (response) => response.blob(),
      }),
      providesTags: [STATEMENTS],
    }),
  }),
});

export const {
  useLazyDownloadStatementQuery,
} = statementAPI;
