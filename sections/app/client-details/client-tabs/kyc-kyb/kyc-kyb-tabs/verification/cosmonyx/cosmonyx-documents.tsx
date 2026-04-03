import { Box, Button, CircularProgress, Typography } from "@mui/material";
import {
  CustomTable,
  CommonSearch,
  RHFTextField,
  RhfSelect,
  FormProvider,
  CustomModal,
  UploadFileForSlide,
} from "@root/components";
import React from "react";
import useCosmonyxDocuments from "./use-cosmonyx-documents";
import { getCosmonyxDocumentColumns } from "./cosmonyx-documents.data";

const CosmonyxDocuments = () => {
  const {
    // State
    currentPage,
    totalPages,
    setSearchValue,
    viewDocumentModalOpen,
    changeStatusModalOpen,
    selectedDocument,
    documentViewUrl,
    isViewDocumentLoading,
    isViewDocumentError,
    // Form methods
    changeStatusMethods,
    // Handlers
    handleViewDocument,
    handleCloseViewDocument,
    handleEditDocument,
    handleCloseChangeStatus,
    handleConfirmStatusChange,
    handlePageChange,
    // Data
    filteredCosmonyxDocuments,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleSubmitDocuments,
    modalMethods,
  } = useCosmonyxDocuments();

  // Get table columns with handlers
  const cosmonyxDocumentColumns = getCosmonyxDocumentColumns(
    handleViewDocument,
    handleEditDocument
  );

  return (
    <>
      <Box
        sx={{
          bgcolor: "common.white",
          borderRadius: 2,
          p: 3,
          boxShadow: 1,
        }}
      >
        {/* Search Component */}
        <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <CommonSearch
            label="Search..."
            width="20%"
            setSearchBy={setSearchValue}
            startAdornment={true}
            startIconPosition="start"
          />

          <Button
            variant="contained"
            size="small"
            onClick={handleOpenModal}
          >
            Add More Documents
          </Button>
        </Box>

        {/* Documents Table */}
        <CustomTable
          columns={cosmonyxDocumentColumns}
          data={filteredCosmonyxDocuments}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </Box>

      {/* View Document Modal */}
      <CustomModal
        open={viewDocumentModalOpen}
        onClose={handleCloseViewDocument}
        title="View Document"
        hideFooter={true}
        maxWidth="lg"
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
            minHeight: "400px",
          }}
        >
          {isViewDocumentLoading ||
          (selectedDocument && !isViewDocumentError && documentViewUrl === null) ? (
            <CircularProgress />
          ) : documentViewUrl ? (
            (() => {
              const docName = selectedDocument?.originalName ?? "Document";
              const isPdf =
                docName.toLowerCase().endsWith(".pdf") ||
                documentViewUrl.toLowerCase().includes(".pdf");
              if (isPdf) {
                return (
                  <Box
                    component="iframe"
                    src={documentViewUrl}
                    title={docName}
                    sx={{
                      width: "100%",
                      minHeight: "70vh",
                      border: "none",
                      borderRadius: 1,
                    }}
                  />
                );
              }
              return (
                <Box
                  component="img"
                  src={documentViewUrl}
                  alt={docName}
                  sx={{
                    maxWidth: "100%",
                    maxHeight: "70vh",
                    objectFit: "contain",
                    borderRadius: 1,
                  }}
                />
              );
            })()
          ) : (
            <Typography color="grayscale.500">
              Document not available
            </Typography>
          )}
        </Box>
      </CustomModal>

      {/* Change Status Modal */}
      <CustomModal
        open={changeStatusModalOpen}
        onClose={handleCloseChangeStatus}
        title="Change Status"
        acceptText="Confirm"
        rejectText="Cancel"
        onAccept={handleConfirmStatusChange}
        onReject={handleCloseChangeStatus}
        acceptButtonProps={{
          sx: {
            bgcolor: "grayscale.900",
            color: "common.white",
          },
        }}
        maxWidth="sm"
      >
        <FormProvider methods={changeStatusMethods}>
          <Box sx={{ mt: 2 }}>
            <Box sx={{ mb: 3 }}>
              <RhfSelect
                name="status"
                outerLabel="Status"
                placeholder="Select status"
                options={["pending", "approved", "rejected", "expired"]}
                required
              />
            </Box>
            <Box>
              <RHFTextField
                name="reason"
                label="Reason For Update"
                placeholder="Enter reason"
                multiline
                rows={4}
              />
            </Box>
          </Box>
        </FormProvider>
      </CustomModal>

      <CustomModal
        open={isModalOpen}
        onClose={handleCloseModal}
        title="Upload Document"
        acceptText="Submit"
        rejectText="Cancel"
        onAccept={handleSubmitDocuments}
        onReject={handleCloseModal}
        acceptButtonProps={{
          sx: {
            bgcolor: "grayscale.900",
            color: "common.white",
            "&:hover": {
              bgcolor: "grayscale.800",
            },
          },
        }}
        maxWidth="sm"
      >
        <FormProvider methods={modalMethods}>
          <Box sx={{ mt: 2, mb: 2 }}>
            <Typography
              variant="textSmMedium"
              color="grayscale.800"
              sx={{ mb: 2 }}
            >
              Attachment
            </Typography>
            <UploadFileForSlide
              name="document"
              label=""
              accept="image/jpeg,image/png,application/pdf"
              labelText="Drag & drop files or Browse"
              subLabelText="Max size: 3MB • Supported: JPG, PNG and PDF"
            />
          </Box>
        </FormProvider>
      </CustomModal>
    </>
  );
};

export default CosmonyxDocuments;
