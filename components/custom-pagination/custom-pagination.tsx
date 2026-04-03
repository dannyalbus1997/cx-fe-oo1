"use client";

import React, { useCallback } from "react";
import { Box, Typography, Pagination, PaginationItem } from "@mui/material";
import {
  ArrowBackIosRounded,
  ArrowForwardIosRounded,
} from "@mui/icons-material";
import { styles } from "./custom-pagination.styles";
import { CustomPaginationProps } from "./custom-pagination.interface";
import { DATA_TYPES, PAGINATION } from "@shared/utils";

const CustomPagination: React.FC<CustomPaginationProps> = (
  props: CustomPaginationProps,
) => {
  const {
    currentPage = PAGINATION?.CURRENT_PAGE,
    totalPages = PAGINATION?.PAGE_COUNT,
    onPageChange,
    paginationProps,
    limit = PAGINATION?.PAGE_LIMIT,
    setPage,
    pageKeyName = "offset",
  } = props;

  const handlePageChange = useCallback(
    (_: any, page: any) => {
      if (!!onPageChange) {
        onPageChange(page);
        return;
      }
      const newPage = (page - 1) * limit;
      setPage((prev: any) => {
        return typeof prev !== DATA_TYPES?.OBJECT
          ? newPage
          : {
              ...prev,
              [pageKeyName]: prev?.limit ? (page - 1) * prev.limit : newPage,
            };
      });
    },
    [onPageChange, limit, setPage, pageKeyName],
  );

  const renderItem = useCallback(
    (item: any) => (
      <PaginationItem
        slots={{
          previous: () => <ArrowBackIosRounded fontSize="small" />,
          next: () => <ArrowForwardIosRounded fontSize="small" />,
        }}
        {...item}
      />
    ),
    [],
  );

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      sx={styles.currentPageBox}
    >
      <Typography sx={styles.currentPage} variant="subtitle1">
        Showing {currentPage} of {totalPages}
      </Typography>

      <Box ml="auto">
        <Pagination
          sx={styles.pagination}
          renderItem={renderItem}
          size="small"
          variant="outlined"
          shape="rounded"
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          {...paginationProps}
        />
      </Box>
    </Box>
  );
};

export default CustomPagination;
