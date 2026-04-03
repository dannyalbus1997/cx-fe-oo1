import { Box } from "@mui/material";
import { ApiErrorState } from "../api-error-state";
import { IsFetching, NoContentFound } from "../table-components";
import { ApiRequestFlowPropsI } from "./ApiRequestFlow.interface";
import { TableSkeleton } from "../skeletons";

export const ApiRequestFlow = (props: ApiRequestFlowPropsI) => {
  const {
    showLoader = false,
    hasError = false,
    hasNoData = false,
    children = null,
    errorChildren = null,
    errorButtonVisibility = true,
    errorButtonClick,
    noDataChildren = null,
    hasNoDataImage = true,
    noDataMessage = "",
    hasErrorImage = true,
    errorMessage = "",
    errorHeight = "50vh",
    noDataHeight = errorHeight,
    isFormLoader = false,
    loadersLength = 4,
    gridLoader = 12,
    isRefetching = false,
    skeletonComponent = (
      <TableSkeleton
        isFormLoader={isFormLoader}
        length={loadersLength}
        sm={gridLoader?.sm}
        md={gridLoader?.md ?? gridLoader}
        lg={gridLoader?.lg ?? gridLoader}
        xl={gridLoader?.xl ?? gridLoader}
      />
    ),
    errorComponent = (
      <ApiErrorState
        buttonVisibility={errorButtonVisibility}
        buttonClick={errorButtonClick}
        message={errorMessage}
        imageVisibility={hasErrorImage}
        height={errorHeight}
        messageVisibility={!!errorMessage?.length}
      >
        {errorChildren}
      </ApiErrorState>
    ),
    noDataComponent = (
      <NoContentFound
        message={noDataMessage}
        imageVisibility={hasNoDataImage}
        height={noDataHeight}
        messageVisibility={!!noDataMessage?.length}
      >
        {noDataChildren}
      </NoContentFound>
    ),
  } = props;

  if (showLoader) return skeletonComponent;

  if (hasError) return errorComponent;

  if (hasNoData) return noDataComponent;

  return (
    <Box sx={{ position: "relative" }}>
      {isRefetching && <IsFetching isFetching={isRefetching} />}
      {children}
    </Box>
  );
};

export default ApiRequestFlow;
