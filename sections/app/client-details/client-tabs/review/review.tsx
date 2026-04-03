"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  CommonCard,
  CommonSearch,
  DropdownButton,
  Button,
  CustomTable,
  BoxLayout
} from "@root/components";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AddReviewModal from "./add-review-modal";

interface ReviewData {
  date: string;
  reviewedBy: string;
  reviewReason: string;
  finalOutcome: string;
  riskType: string;
  nextReviewDate: string;
  document: string;
}

const ReviewTab = () => {
  const [isAddReviewModalOpen, setIsAddReviewModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reviewData: ReviewData[] = [
    {
      date: "06-24-2026",
      reviewedBy: "John Doe",
      reviewReason: "Initial Review",
      finalOutcome: "Approved",
      riskType: "Low",
      nextReviewDate: "09-31-2026",
      document: "document.pdf"
    },
    {
      date: "05-15-2026",
      reviewedBy: "Jane Smith",
      reviewReason: "Quarterly Check",
      finalOutcome: "Pending",
      riskType: "Medium",
      nextReviewDate: "08-15-2026",
      document: "review_report.docx"
    },
    {
      date: "04-10-2026",
      reviewedBy: "Mike Johnson",
      reviewReason: "Compliance Audit",
      finalOutcome: "Rejected",
      riskType: "High",
      nextReviewDate: "07-10-2026",
      document: "audit_summary.pdf"
    }
  ];

  const tableColumns = [
    {
      id: "date",
      accessorKey: "date",
      header: "Date",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "reviewedBy",
      accessorKey: "reviewedBy",
      header: "Reviewed By",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "reviewReason",
      accessorKey: "reviewReason",
      header: "Review Reason",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "finalOutcome",
      accessorKey: "finalOutcome",
      header: "Final Outcome",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "riskType",
      accessorKey: "riskType",
      header: "Risk Type",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "nextReviewDate",
      accessorKey: "nextReviewDate",
      header: "Next Review Date",
      cell: (info: any) => info.getValue(),
    },
    {
      id: "document",
      accessorKey: "document",
      header: "Document",
      cell: (info: any) => (
        <Typography sx={{ color: "primary.main", cursor: "pointer" }}>
          {info.getValue()}
        </Typography>
      ),
    },
  ];
const DOWNLOAD_OPTIONS: any[] = [
  {
    id: "1",
    title: "Download Excel",
  },
  {
    id: "2",
    title: "Download PDF",
  },
];

  // const handleDownload = (option: any) => {
  //   // TODO: Implement download functionality based on option
  //   // For example: downloadAsPDF(), downloadAsExcel(), etc.
  //   console.log(`Download option: ${option.title}`);
  // };

  const handleAddReview = () => {
    setIsAddReviewModalOpen(true);
  };

  const handleCloseAddReviewModal = () => {
    setIsAddReviewModalOpen(false);
  };

  const handleSubmitReview = () => {
    setIsSubmitting(true);
    // TODO: Implement API call to submit review
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsAddReviewModalOpen(false);
      // TODO: Show success message and refresh data
    }, 1500);
  };

  // const handleSearch = (value: string) => {
  //   setSearchValue(value);
  //   // TODO: Implement search functionality
  //   // For example: filterReviewData(value)
  // };

  return (
    <Box sx={{ pb: 3, pt: 1, px: 1.5 }}>
      {/* User Name */}
      <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, color: "text.secondary" }} >
        Emma Thompson
      </Typography>
 <CommonCard>
      {/* Search and Actions Bar */}
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", alignItems: { xs: "stretch", sm: "center" }, gap: { xs: 1, sm: 0 }, mb: 2 }}>
                <BoxLayout
              customStyles={{
                width: { xs: "100%", sm: "auto" },
                minWidth: { xs: "100%", sm: "200px" },
                maxWidth: { xs: "100%", sm: "400px" },
              }}
            >
              <CommonSearch
                label="Search..."
                startAdornment
                endAdornment={false}
                width="100%"
              />
    
            </BoxLayout>
        
        <Box sx={{ display: "flex", gap: 2 }}>
                <DropdownButton
                            dropdownOptions={DOWNLOAD_OPTIONS}
                            btnVariant="outlined"
                            color="inherit"
                            endIcon={<KeyboardArrowDownIcon />}
                            dropdownName="Download"
                            size="small"
                            fullWidth
                          />
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            fullWidth
                            onClick={handleAddReview}
                            sx={{
                              backgroundColor: "grayscale.900",
                              color: "common.white",
                              "&:hover": {
                                backgroundColor: "grayscale.800",
                              },
                            }}
                          >
                            Add Review
                          </Button>
        </Box>
      </Box>

          <BoxLayout
            customStyles={{
              width: "100%",
              overflowX: { xs: "auto", sm: "visible" },
              "& .MuiTableRow-root": {
                "&:hover": {
                  backgroundColor: "background.paper !important",
                },
                cursor: "default !important",
              },
              "& .MuiTableBody-root .MuiTableRow-root": {
                "&:hover": {
                  backgroundColor: "background.paper !important",
                },
              },
            }}
          >
                  <CustomTable
          columns={tableColumns}
          data={reviewData}
          isLoading={false}
          isError={false}
          isSuccess={true}
          isFetching={false}
          isPagination={false}
          onRowClick={undefined}
          showSerialNo={true}
          serialNoTitle="Sr."
        />
          </BoxLayout>




      </CommonCard>

      {/* Add Review Modal */}
      <AddReviewModal
        open={isAddReviewModalOpen}
        onClose={handleCloseAddReviewModal}
        onSubmit={handleSubmitReview}
        isLoading={isSubmitting}
      />
    </Box>
  );
};

export default ReviewTab;
