"use client";

import React from "react";
import { Box } from "@mui/material";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
} from "@root/components";
import { useAssignManagerModal } from "./use-assign-manager-modal";
import type { AssignToFormData } from "./use-assign-manager-modal";
import { SingleSelectManagerDropdown } from "@root/components/global-dropdowns/managers-dropdown";

export type { AssignToFormData };

interface AssignManagerModalProps {
  open: boolean;
  onClose: () => void;
  onAccept: (data: AssignToFormData) => void;
  isLoading?: boolean;
}

const AssignManagerModal: React.FC<AssignManagerModalProps> = ({
  open,
  onClose,
  onAccept,
  isLoading = false,
}) => {
  const { methods, handleSubmit, handleClose } =
    useAssignManagerModal({
      onClose,
      onAccept,
    });

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Assign To"
      acceptText="Confirm"
      rejectText="Cancel"
      onAccept={methods.handleSubmit(handleSubmit)}
      isSubmitButton
      maxWidth="sm"
      isLoading={isLoading}
    >
      <FormProvider
        methods={methods}
        onSubmit={methods.handleSubmit(handleSubmit)}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          <SingleSelectManagerDropdown
            name="assignTo"
            label="Assign To"
            placeholder="Select"
            size="small"
            required
            externalParams={{ applicationType: "ADMIN_APP" }}
          />
          <RHFTextField
            name="reasonForChange"
            label="Reason For Change"
            placeholder="Enter reason"
            multiline
            rows={4}
            fullWidth
          />
        </Box>
      </FormProvider>
    </CustomModal>
  );
};

export default AssignManagerModal;

