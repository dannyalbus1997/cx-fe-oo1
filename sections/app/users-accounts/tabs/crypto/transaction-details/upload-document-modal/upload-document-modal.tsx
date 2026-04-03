"use client";

import { Box } from "@mui/material";
import {
  BoxLayout,
  CommonLinearProgress,
  CustomModal,
  CustomTypography,
  FormProvider,
  IconButton,
} from "@root/components";
import DeleteUploadIcon from "@root/components/icons/DeleteUploadIcon";
import UploadIcon from "@root/components/icons/UploadIcon";
import UploadFolderIcon from "@root/components/icons/UploadFolderIcon";
import type { UploadDocumentModalProps } from "./upload-document-modal.interface";
import { uploadDocumentModalStyles as styles } from "./upload-document-modal.styles";
import { useUploadDocumentModal } from "./use-upload-document-modal";
import { ACCEPTED_LABEL, MAX_FILE_SIZE_MB } from "./upload-document-modal.data";

const IMAGE_EXTENSIONS = /\.(jpe?g|png|gif|webp|bmp)(\?|$)/i;
const isImageUrl = (url: string) => IMAGE_EXTENSIONS.test(url);

const UploadDocumentModal = (props: UploadDocumentModalProps) => {
  const { open, onClose, mode = "upload", viewDocument } = props;
  const isViewMode = mode === "view" || !!viewDocument;

  const {
    methods,
    handleFormSubmit,
    isSubmitting,
    uploadedFile,
    uploadProgress,
    isDragging,
    handleFileChange,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleRemoveFile,
    getFileFormat,
    formatFileSize,
  } = useUploadDocumentModal({ open, onClose });

  const documentUrl = viewDocument?.documentUrl;
  const documentName = viewDocument?.documentName;

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={isViewMode ? "View Document" : "Upload Document"}
      rejectText={isViewMode ? "Close" : "Cancel"}
      acceptText={isViewMode ? "Submit" : "Submit"}
      onReject={onClose}
      onAccept={isViewMode ? undefined : handleFormSubmit}
      acceptButtonProps={{ color: "primary" }}
      acceptButtonDisabled={!uploadedFile || isSubmitting}
      isLoading={isSubmitting}
      maxWidth={isViewMode ? "md" : "sm"}
      hideAcceptBtn={isViewMode}
    >
      {isViewMode ? (
        <Box
          sx={{
            minHeight: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
          }}
        >
          {documentUrl ? (
            isImageUrl(documentUrl) ? (
              <Box
                component="img"
                src={documentUrl}
                alt={documentName ?? "Document"}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                }}
              />
            ) : (
              <Box
                component="iframe"
                src={documentUrl}
                title={documentName ?? "Document"}
                sx={{
                  width: "100%",
                  minHeight: 480,
                  border: "none",
                  borderRadius: 1,
                }}
              />
            )
          ) : (
            <CustomTypography variant="textMd" color="grayscale.600">
              {documentName
                ? `"${documentName}" – Document preview will be available when the document URL is provided.`
                : "No document to display"}
            </CustomTypography>
          )}
        </Box>
      ) : (
        <FormProvider methods={methods} onSubmit={handleFormSubmit}>
          <BoxLayout customStyles={styles.container}>
            <CustomTypography
              variant="textSm"
              customStyles={styles.attachmentLabel}
            >
              Attachment
            </CustomTypography>
            <BoxLayout
              component="div"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => {
                const input = document.getElementById(
                  "crypto-upload-document-input"
                );
                input?.click();
              }}
              customStyles={styles.dropZone(isDragging)}
            >
              <input
                type="file"
                id="crypto-upload-document-input"
                accept="application/pdf,image/jpeg,image/png,image/jpg"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              <UploadFolderIcon width="48px" height="48px" />
              <CustomTypography variant="textSm" customStyles={styles.dragText}>
                Drag & drop files or Browse
              </CustomTypography>
              <CustomTypography
                variant="textXs"
                customStyles={styles.dragSubText}
              >
                Max size: {MAX_FILE_SIZE_MB}MB • Supported: {ACCEPTED_LABEL}
              </CustomTypography>
            </BoxLayout>

            {uploadedFile && (
              <BoxLayout customStyles={styles.uploadedFileContainer}>
                <BoxLayout customStyles={styles.uploadedFileContent}>
                  <UploadIcon width="42px" height="44px" />
                  <BoxLayout customStyles={styles.uploadedFileDetails}>
                    <CustomTypography
                      variant="textSm"
                      customStyles={styles.fileName}
                    >
                      {uploadedFile.name}
                    </CustomTypography>
                    <CustomTypography
                      variant="textXs"
                      customStyles={styles.fileFormat}
                    >
                      File Format: {getFileFormat(uploadedFile)}
                    </CustomTypography>
                    <CustomTypography
                      variant="textXs"
                      customStyles={styles.fileSize}
                    >
                      File Size: {formatFileSize(uploadedFile.size)}
                    </CustomTypography>
                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <CommonLinearProgress
                        variant="determinate"
                        value={uploadProgress}
                        customStyles={styles.progressBar}
                      />
                    )}
                  </BoxLayout>
                </BoxLayout>
                <IconButton
                  onClick={handleRemoveFile}
                  sx={styles.deleteButton}
                  size="small"
                  icon={<DeleteUploadIcon width="24px" height="24px" />}
                  aria-label="Remove file"
                />
              </BoxLayout>
            )}
          </BoxLayout>
        </FormProvider>
      )}
    </CustomModal>
  );
};

export default UploadDocumentModal;
