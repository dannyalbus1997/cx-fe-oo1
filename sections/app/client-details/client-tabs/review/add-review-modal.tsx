"use client";

import React from "react";
import { Box } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import {
  CustomModal,
} from "@root/components";
import { UploadFileForSlide, RHFTextField, SearchableSelect, RhfDatePicker } from "@root/components/rhf";
import { FormProvider, useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

interface AddReviewFormData {
  reviewPerson: string;
  reviewReason: string;
  nextReviewDate: string;
  riskType: { _id: string; label: string } | null;
  document: File | null;
}

interface AddReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AddReviewFormData) => void;
  isLoading?: boolean;
}

const RISK_TYPE_OPTIONS = [
  { _id: "low", label: "Low Risk" },
  { _id: "medium", label: "Medium Risk" },
  { _id: "high", label: "High Risk" },
];

const addReviewValidationSchema = Yup.object({
  reviewPerson: Yup.string().required("Reviewer name is required"),
  reviewReason: Yup.string().required("Review reason is required"),
  nextReviewDate: Yup.string().required("Next review date is required"),
  riskType: Yup.object().nullable().required("Risk type is required"),
  document: Yup.mixed().required("Document is required"),
});

const AddReviewModal: React.FC<AddReviewModalProps> = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const methods = useForm<AddReviewFormData>({
    resolver: yupResolver(addReviewValidationSchema) as any,
    defaultValues: {
      reviewPerson: "Emma Watson",
      reviewReason: "",
      nextReviewDate: "",
      riskType: null,
      document: null,
    },
  });

  const handleClose = () => {
    methods.reset();
    onClose();
  };

  const handleSubmitWithReset = (data: AddReviewFormData) => {
    onSubmit(data);
    methods.reset();
  };

  return (
    <FormProvider {...methods}>
      <CustomModal
        open={open}
        onClose={handleClose}
        title="Add Review"
        maxWidth="sm"
        acceptText="Submit"
        rejectText="Cancel"
        onAccept={methods.handleSubmit(handleSubmitWithReset)}
        onReject={handleClose}
        isLoading={isLoading}
        acceptButtonDisabled={false}
        isSubmitButton
        paperSx={{
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        
        <Box sx={{ px:.5, py:1 }}>
          <Grid2 container spacing={1}>
            
            {/* Review Person */}
            <Grid2 size={{ xs: 12 }}>
              <RHFTextField
                name="reviewPerson"
                label="Review Person"
                placeholder="Enter reviewer name"
                required
                disabled
              />
            </Grid2>

            {/* Review Reason */}
            <Grid2 size={{ xs: 12 }}>
              <RHFTextField
                name="reviewReason"
                label="Review Reason"
                placeholder="Enter review reason"
                required
                multiline
                minRows={3}
              />
            </Grid2>

            {/* Next Review Date */}
            <Grid2 size={{ xs: 12 }}>
              <RhfDatePicker
                name="nextReviewDate"
                label="Next Review Date"
                required
                fullWidth
              />
            </Grid2>

            {/* Risk Type */}
            <Grid2 size={{ xs: 12 }}>
              <SearchableSelect
                name="riskType"
                label="Risk Type"
                placeholder="Select"
                options={RISK_TYPE_OPTIONS}
                required
              />
            </Grid2>

            {/* File Upload */}
            <Grid2 size={{ xs: 12 }}>
              <UploadFileForSlide
                name="document"
                label="Attach Document"
                required
                labelText="Drag & drop files or Browse"
                subLabelText="Supported formats: JPG, PNG, PDF (Max size: 3MB)"
                accept="image/jpeg,image/png,application/pdf"
              />
            </Grid2>

          </Grid2>
        </Box>
      </CustomModal>
    </FormProvider>
  );
};

export default AddReviewModal;