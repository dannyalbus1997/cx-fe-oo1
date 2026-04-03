import { DATA_TYPES, PAGINATION } from "@shared/utils";
import { useCallback } from "react";
import { PaginatedButtonPropsI } from "./PaginatedButton.interface";

export const usePaginatedButton = (props: PaginatedButtonPropsI) => {
  const {
    limit = 1,
    setPage,
    pageKeyName = PAGINATION?.PAGE_KEY_NAME,
    totalPages = PAGINATION?.PAGE_COUNT,
  } = props;

  const handlePageChange = useCallback(
    (e: any) => {
      const page = +e.currentTarget.dataset.id;
      if (page === totalPages) return;
      const getNextPage = page < totalPages ? page + 1 : totalPages;
      const newPage = (getNextPage - 1) * limit;
      setPage((prev: any) => {
        return typeof prev !== DATA_TYPES?.OBJECT
          ? newPage
          : {
              ...prev,
              [pageKeyName]: prev?.limit ? (page - 1) * prev.limit : newPage,
            };
      });
    },
    [limit, setPage, pageKeyName],
  );

  return {
    handlePageChange,
  };
};
