import { useCallback } from "react";
import { errorSnackbar, successSnackbar } from "../libs";

export const useMutationApi = (props: any) => {
  const { apiQuery, successMessage = "", errorMessage = undefined } = props;

  const [apiQueryTrigger, apiQueryResult] = apiQuery();

  const handleQuery = useCallback(
    async (apiPayload: any) => {
      try {
        const response = await apiQueryTrigger(apiPayload)?.unwrap();

        // Wrap snackbar in try/catch so UI flow is not blocked
        try {
          successSnackbar(response?.data?.message || successMessage);
        } catch (snackbarError) {
          // eslint-disable-next-line no-console
          console.error("Snackbar error (success):", snackbarError);
        }

        return response;
      } catch (error: any) {
        // Show error toast, but never let snackbar failures break the mutation flow
        try {
          errorSnackbar(error?.data?.message ?? (error?.message || errorMessage));
        } catch (snackbarError) {
          // eslint-disable-next-line no-console
          console.error("Snackbar error (error):", snackbarError);
        }

        throw error;
      }
    },
    [apiQueryTrigger, successMessage, errorMessage],
  );

  const { isLoading, isError, isSuccess, data } = apiQueryResult;

  return {
    handleQuery,
    isLoading,
    isSuccess,
    isError,
    data,
  };
};
