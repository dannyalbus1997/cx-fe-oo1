"use client";

import { Box } from "@mui/material";
import { CustomTable } from "@root/components";
import {
  SCHEDULED_PAYMENTS_TABLE_COLUMNS,
} from "./scheduled-payments-table-data";
import useScheduledPaymentsTable from "./use-scheduled-payments-table";

interface ScheduledPaymentsTableProps {
  filterType?: "all" | "scheduled" | "instant";
  listParams: Record<string, unknown>;
  page: number;
  onPageChange: (page: number) => void;
  skipQuery?: boolean;
}

const ScheduledPaymentsTable = ({
  filterType = "all",
  listParams,
  page,
  onPageChange,
  skipQuery = false,
}: ScheduledPaymentsTableProps) => {
  const {
    data,
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    isLoading,
    isError,
    isSuccess,
    isFetching,
  } = useScheduledPaymentsTable({ filterType, listParams, page, onPageChange, skipQuery });

  return (
    <Box>
      <CustomTable
        columns={SCHEDULED_PAYMENTS_TABLE_COLUMNS}
        data={data}
        isLoading={isLoading}
        isError={isError}
        isSuccess={isSuccess}
        isFetching={isFetching}
        isPagination={true}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onSortByChange={handleSortByChange}
        onRowClick={handleRowClick}
        showSerialNo={true}
        serialNoTitle="Sr. No."
      />
    </Box>
  );
};

export default ScheduledPaymentsTable;

