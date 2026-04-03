"use client";
import { CustomModal, FormProvider, UploadFileForSlide } from "@root/components";
import { Box, Typography } from "@mui/material";
import type { UseFormReturn } from "react-hook-form";

interface UploadDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  methods: UseFormReturn<any>;
  isUploading: boolean;
}

const UploadDocumentModal = ({
  open,
  onClose,
  onSubmit,
  methods,
  isUploading,
}: UploadDocumentModalProps) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Upload Document"
      acceptText="Submit"
      rejectText="Cancel"
      onAccept={onSubmit}
      onReject={onClose}
      acceptButtonProps={{
        color: "primary",
        disabled: isUploading,
      }}
      maxWidth="sm"
    >
      <FormProvider methods={methods}>
        <Box sx={{ mt: 2 }}>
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
  );
};

export default UploadDocumentModal;

