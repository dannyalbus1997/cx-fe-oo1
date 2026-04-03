import { Box, CircularProgress } from "@mui/material";
import {
  CustomTable,
  CommonSearch,
  CustomModal,
} from "@root/components";
import React from "react";
import useOtherDocuments from "./use-other-documents";
import { getOtherDocumentColumns } from "./other-documents.data";

const OtherDocuments = ({ inspectionId }: { inspectionId: string }) => {
  const {
    currentPage,
    totalPages,
    setSearchValue,
    viewDocumentModalOpen,
    selectedDocument,
    handleViewDocument,
    handleCloseViewDocument,
    handlePageChange,
    otherDocuments,
    isLoading,
    documentPreview,
    isDocumentPreviewLoading,
  } = useOtherDocuments(inspectionId);

  const otherDocumentColumns = getOtherDocumentColumns(handleViewDocument);


  return (
    <>
      <Box>
        <Box sx={{ mb: 3 }}>
          <CommonSearch
            label="Search..."
            width="20%"
            setSearchBy={setSearchValue}
            startAdornment={true}
            startIconPosition="start"
          />
        </Box>

        <CustomTable
          columns={otherDocumentColumns}
          data={otherDocuments}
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
          {isDocumentPreviewLoading ? <CircularProgress /> : (
            <>
          {selectedDocument && (
            <Box
              component="img"
              src={`data:image/jpeg;base64,${documentPreview.data}`}
              alt={"Document"}
              sx={{
                maxWidth: "100%",
                maxHeight: "70vh",
                objectFit: "contain",
                borderRadius: 1,
              }}
            />
          )}
          </>
        )}
        </Box>
      </CustomModal>
    </>
  );
};

export default OtherDocuments;
