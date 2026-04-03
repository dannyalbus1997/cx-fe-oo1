"use client";

import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { CustomModal, FormProvider, CommonTextField, UploadFileForSlide } from "@root/components";
import type { UseFormReturn } from "react-hook-form";
import type { UploadDocumentFormValues } from "../types";

interface TransactionDetailsRightColumnModalsProps {
  isUploadDocumentOpen: boolean;
  setIsUploadDocumentOpen: (value: boolean) => void;
  uploadDocumentMethods: UseFormReturn<UploadDocumentFormValues>;
  handleUploadDocumentSubmit: () => void;
  isAddNoteOpen: boolean;
  setIsAddNoteOpen: (value: boolean) => void;
  noteDescription: string;
  setNoteDescription: (value: string) => void;
  handleAddNoteSubmit: () => void;
  isAddingNote: boolean;
  handleOpenAddNote: () => void;
  handleViewNote: (noteText: string) => void;
  handleCloseNoteModal: () => void;
  viewNoteContent: string | null;
  isViewDocumentOpen: boolean;
  viewDocumentUrl: string | null;
  isViewDocumentLoading: boolean;
  closeViewDocumentModal: () => void;
  isDeleteDocumentModalOpen: boolean;
  closeDeleteDocumentModal: () => void;
  handleConfirmDeleteDocument: () => void;
  isDeletingDocument: boolean;
}

const IMAGE_EXTENSIONS = /\.(jpe?g|png|gif|webp|bmp)(\?|$)/i;

const TransactionDetailsRightColumnModals: React.FC<TransactionDetailsRightColumnModalsProps> = ({
  isUploadDocumentOpen,
  setIsUploadDocumentOpen,
  uploadDocumentMethods,
  handleUploadDocumentSubmit,
  isAddNoteOpen,
  setIsAddNoteOpen,
  noteDescription,
  setNoteDescription,
  handleAddNoteSubmit,
  isAddingNote,
  handleOpenAddNote,
  handleViewNote,
  handleCloseNoteModal,
  viewNoteContent,
  isViewDocumentOpen,
  viewDocumentUrl,
  isViewDocumentLoading,
  closeViewDocumentModal,
  isDeleteDocumentModalOpen,
  closeDeleteDocumentModal,
  handleConfirmDeleteDocument,
  isDeletingDocument,
}) => {
  const isImageUrl = (url: string) => IMAGE_EXTENSIONS.test(url);

  return (
    <>
      {/* Upload Document Modal */}
      <CustomModal
        open={isUploadDocumentOpen}
        onClose={() => {
          setIsUploadDocumentOpen(false);
          uploadDocumentMethods.reset();
        }}
        title="Upload Document"
        acceptText="Submit"
        rejectText="Cancel"
        onAccept={handleUploadDocumentSubmit}
        onReject={() => {
          setIsUploadDocumentOpen(false);
          uploadDocumentMethods.reset();
        }}
        maxWidth="sm"
        acceptButtonProps={{
          variant: "contained",
          sx: {
            border: "1px solid #070C0A",
            backgroundColor: "#070C0A",
            color: "common.white",
            "&:hover": {
              backgroundColor: "#070C0A",
              border: "1px solid #070C0A",
            },
          },
        }}
      >
        <FormProvider methods={uploadDocumentMethods}>
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 3 }}>
            <Typography variant="textSmMedium" color="grayscale.800" sx={{ mb: 1 }}>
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

      {/* Add Note / View Note Modal */}
      <CustomModal
        open={isAddNoteOpen}
        onClose={handleCloseNoteModal}
        title={viewNoteContent != null ? "View Note" : "Add Note"}
        acceptText="Save"
        rejectText="Cancel"
        isLoading={isAddingNote}
        hideAcceptBtn={viewNoteContent != null}
        acceptButtonProps={{
          variant: "outlined",
          color: "inherit",
          sx: {
            border: "1px solid #070C0A",
            backgroundColor: "transparent",
            color: "#070C0A",
            "&:hover": {
              border: "1px solid #070C0A",
              backgroundColor: "#070C0A",
              color: "common.white",
            },
          },
        }}
        onAccept={handleAddNoteSubmit}
        onReject={handleCloseNoteModal}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <Typography variant="textSmMedium" color="grayscale.800">
            Description
          </Typography>
          <CommonTextField
            name="noteDescription"
            placeholder="Enter note.."
            multiline
            rows={6}
            fullWidth
            value={viewNoteContent != null ? viewNoteContent : noteDescription}
            onChangeHandler={(value) => setNoteDescription(String(value))}
            disabled={viewNoteContent != null}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                alignItems: "flex-start",
              },
              "& .MuiInputBase-input": {
                minHeight: "120px",
              },
            }}
          />
        </Box>
      </CustomModal>

      {/* View Document Modal */}
      <CustomModal
        open={isViewDocumentOpen}
        onClose={closeViewDocumentModal}
        title="View Document"
        maxWidth="md"
        hideFooter
        hideAcceptBtn
        hideCancelBtn
      >
        <Box sx={{ minHeight: 320, display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
          {isViewDocumentLoading ? (
            <CircularProgress size={40} />
          ) : viewDocumentUrl ? (
            isImageUrl(viewDocumentUrl) ? (
              <Box
                component="img"
                src={viewDocumentUrl}
                alt="Document"
                sx={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                }}
              />
            ) : (
              <Box
                component="iframe"
                src={viewDocumentUrl}
                title="Document"
                sx={{
                  width: "100%",
                  minHeight: 480,
                  border: "none",
                  borderRadius: 1,
                }}
              />
            )
          ) : (
            <Typography variant="textMd" color="grayscale.600">
              No document to display
            </Typography>
          )}
        </Box>
      </CustomModal>

      {/* Delete Document Confirmation Modal */}
      <CustomModal
        open={isDeleteDocumentModalOpen}
        onClose={closeDeleteDocumentModal}
        title="Delete Document"
        message="Are you sure you want to delete this document?"
        acceptText="Confirm"
        rejectText="Cancel"
        onAccept={handleConfirmDeleteDocument}
        onReject={closeDeleteDocumentModal}
        maxWidth="xs"
        isLoading={isDeletingDocument}
        acceptButtonProps={{
          variant: "contained",
          color: "error",
          sx: {
            "&:hover": { backgroundColor: "error.dark" },
          },
        }}
      />
    </>
  );
};

export default TransactionDetailsRightColumnModals;
