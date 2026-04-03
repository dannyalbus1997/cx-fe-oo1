import { Theme } from "@mui/material";

export interface CustomPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  paginationProps?: any;
  theme?: Theme;
  limit?: number;
  setPage?: any;
  pageKeyName?: string;
  styles?: {
    currentPageBox?: any;
    currentPage?: (theme: any) => any;
    pagination?: any;
  };
}
