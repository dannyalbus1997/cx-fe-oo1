import { Box } from "@mui/material";
import { CustomTable } from "@root/components";
import React from "react";
import { verificationHistoryColumns } from "./VerificationHistoryData";
import useVerificationHistory from "./useVerificationHistory";

const VerificationHistory = () => {
  const {
    currentPage,
    totalPages,
    paginatedData,
    isLoading,
    handlePageChange,
  } = useVerificationHistory();

  return (
    <Box
      sx={{
        bgcolor: "common.white",
        borderRadius: 2,
        p: 3,
        boxShadow: 1,
      }}
    >
      <Box sx={{ mt: 1, mb: 1 }}>
        <CustomTable
          columns={verificationHistoryColumns}
          data={paginatedData}
          isLoading={isLoading}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </Box>
    </Box>
  );
};

export default VerificationHistory;
