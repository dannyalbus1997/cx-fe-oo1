import { Box, CircularProgress, IconButton, Stack } from "@mui/material";
import { CustomTable, CustomModal } from "@root/components";
import React, { useState, useRef } from "react";
import useIdentityDocuments from "./use-identity-documents";
import { getIdentityDocumentColumns } from "./identity-documents.data";
import { useGetApplicantDocumentPreviewQuery } from "@root/services/sumsub-api/sumsub-api";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const IdentityDocuments = ({ inspectionId }: { inspectionId: string }) => {
  const {
    currentPage,
    totalPages,
    viewDocumentModalOpen,
    selectedDocument,
    handleViewIdentityDocument,
    handleCloseViewDocument,
    handlePageChange,
    identityDocuments,
    isLoading,
  } = useIdentityDocuments();

  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  const identityDocumentColumns = getIdentityDocumentColumns(
    handleViewIdentityDocument
  );

  const { data: documentPreview, isLoading: isDocumentPreviewLoading } =
    useGetApplicantDocumentPreviewQuery(
      {
        inspectionId,
        previewId: selectedDocument?.previewId as string,
      },
      {
        skip: !inspectionId || !selectedDocument?.previewId,
      }
    );

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.5, 5));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.5, 1));
    if (zoom <= 1.5) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleModalClose = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    handleCloseViewDocument();
  };

  return (
    <>
      <Box>
        <Box sx={{ mt: 1, mb: 1 }}>
          <CustomTable
            columns={identityDocumentColumns}
            data={identityDocuments}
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

      <CustomModal
        open={viewDocumentModalOpen}
        onClose={handleModalClose}
        title="View Document"
        hideFooter={true}
        maxWidth="lg"
      >
        <Box sx={{ position: "relative" }}>
          {/* Zoom Controls */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              zIndex: 10,
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              borderRadius: 1,
              p: 0.5,
            }}
          >
            <IconButton
              onClick={handleZoomIn}
              disabled={zoom >= 5}
              size="small"
              sx={{ 
                border: "1px solid #ddd",
                backgroundColor: "#fff",
                color: "#333",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                }
              }}
              title="Zoom In"
            >
              <AddIcon fontSize="small" sx={{ color: "#333" }} />
            </IconButton>
            <IconButton
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              size="small"
              sx={{ 
                border: "1px solid #ddd",
                backgroundColor: "#fff",
                color: "#333",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                }
              }}
              title="Zoom Out"
            >
              <RemoveIcon fontSize="small" sx={{ color: "#333" }} />
            </IconButton>
          </Stack>

          {/* Document Display */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 2,
              minHeight: "400px",
              overflow: "hidden",
              cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "default",
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {isDocumentPreviewLoading ? (
              <CircularProgress />
            ) : selectedDocument && documentPreview?.data ? (
              <Box
                ref={imageRef}
                component="img"
                src={`data:image/jpeg;base64,${documentPreview.data}`}
                alt={
                  (selectedDocument?.docName ||
                    selectedDocument?.documentName ||
                    "Document") as string
                }
                sx={{
                  maxWidth: zoom === 1 ? "100%" : "none",
                  maxHeight: zoom === 1 ? "70vh" : "none",
                  width: zoom > 1 ? `${zoom * 100}%` : "auto",
                  objectFit: "contain",
                  borderRadius: 1,
                  transform: `translate(${position.x}px, ${position.y}px)`,
                  transition: isDragging ? "none" : "transform 0.3s ease",
                  userSelect: "none",
                }}
                draggable={false}
              />
            ) : null}
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

export default IdentityDocuments;
