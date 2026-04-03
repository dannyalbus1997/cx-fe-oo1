"use client";

import {
  BoxLayout,
  CustomModal,
  CustomTypography,
  FormProvider,
  StackLayout,
  UploadFileForSlide,
} from "@root/components";
import { isImageDisplay, useAddDocumentModal } from "./use-add-document-modal";

export interface AddDocumentForm {
  fileName: string;
  file: File | null;
  documentType?: string;
}

export interface AddDocumentPayload {
  file: File;
  fileName?: string;
  documentType?: string;
}

export interface ViewDocumentContent {
  id: string;
  documentName: string;
  uploadedAt?: string;
  uploadedBy?: string;
  mimeType?: string;
}

interface AddDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: AddDocumentPayload) => void | Promise<void>;
  isLoading?: boolean;
  viewContent?: ViewDocumentContent | null;
  viewEntityId?: string;
}

export const AddDocumentModal = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
  viewContent = null,
  viewEntityId = "",
}: AddDocumentModalProps) => {
  const {
    isViewMode,
    documentUrl,
    isViewDocumentLoading,
    methods,
    selectedFile,
    handleClose,
    handleSubmit,
    handleFormSubmit,
  } = useAddDocumentModal({
    open,
    viewContent,
    viewEntityId,
    onClose,
    onSubmit,
    isLoading,
  });

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={isViewMode ? "View Document" : "Add Document"}
      acceptText="Upload"
      rejectText={isViewMode ? "Close" : "Cancel"}
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth={isViewMode ? "md" : "sm"}
      isLoading={isLoading}
      hideAcceptBtn={isViewMode}
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
      acceptButtonDisabled={!selectedFile}
    >
      {isViewMode && viewContent ? (
        <BoxLayout
          customStyles={{
            minHeight: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
            bgcolor: "grayscale.100",
            borderRadius: 1,
            mt: 2,
          }}
        >
          {isViewDocumentLoading ? (
            <CustomTypography variant="body2" color="text.secondary">
              Loading document…
            </CustomTypography>
          ) : documentUrl ? (
            isImageDisplay(documentUrl, viewContent.mimeType) ? (
              <BoxLayout
                component="img"
                customStyles={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                }}
                src={documentUrl}
                alt={viewContent.documentName}
              />
            ) : (
              <BoxLayout
                component="iframe"
                customStyles={{
                  width: "100%",
                  minHeight: 480,
                  border: "none",
                  borderRadius: 1,
                }}
                src={documentUrl}
                title={viewContent.documentName}
              />
            )
          ) : (
            <CustomTypography variant="body2" color="text.secondary">
              No document to display
            </CustomTypography>
          )}
        </BoxLayout>
      ) : (
        <FormProvider
          methods={methods}
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <StackLayout spacing={2.5} customStyles={{ mt: 2 }}>
            <UploadFileForSlide
              name="file"
              label="Attachment"
              accept="application/pdf,image/jpeg,image/png,image/jpg,image/jpeg"
              labelText="Drag and drop files here, or click to select files"
              subLabelText="Max size: 3MB. Supported: PDF, JPG, JPEG, PNG, DOC, DOCX"
            />
          </StackLayout>
        </FormProvider>
      )}
    </CustomModal>
  );
};
