export interface ApiRequestFlowPropsI {
  showLoader?: boolean;
  hasError?: boolean;
  hasNoData?: boolean;
  children?: React.ReactNode;
  errorChildren?: React.ReactNode;
  noDataChildren?: React.ReactNode;
  errorButtonVisibility?: boolean;
  errorButtonClick?: () => void;
  hasNoDataImage?: boolean;
  noDataMessage?: string;
  noDataHeight?: any;
  hasErrorImage?: boolean;
  errorMessage?: string;
  errorHeight?: any;
  isFormLoader?: boolean;
  loadersLength?: number;
  isRefetching?: boolean;
  skeletonComponent?: React.ReactNode;
  errorComponent?: React.ReactNode;
  noDataComponent?: React.ReactNode;
  gridLoader?: number | any;
}
