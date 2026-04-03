"use client";

import { useEffect } from "react";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  RhfDatePicker,
  StackLayout,
} from "@root/components";
import { useForm } from "react-hook-form";

export interface UpdateFollowupForm {
  nextFollowupDate: Date | null;
  remarks: string;
}

interface UpdateFollowupModalProps {
  open: boolean;
  onClose: () => void;
  initialDate?: Date | null;
  initialRemarks?: string;
  onSubmit?: (data: UpdateFollowupForm) => void;
}

export const UpdateFollowupModal = ({
  open,
  onClose,
  initialDate = null,
  initialRemarks = "",
  onSubmit,
}: UpdateFollowupModalProps) => {
  const methods = useForm<UpdateFollowupForm>({
    defaultValues: {
      nextFollowupDate: initialDate,
      remarks: initialRemarks,
    },
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (open) {
      reset({
        nextFollowupDate: initialDate,
        remarks: initialRemarks,
      });
    }
  }, [open, initialDate, initialRemarks, reset]);

  const handleClose = () => {
    reset({
      nextFollowupDate: initialDate,
      remarks: initialRemarks,
    });
    onClose();
  };

  const handleFormSubmit = (data: UpdateFollowupForm) => {
    onSubmit?.(data);
    handleClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={
        "Update Followup"
      }
      acceptText="UPDATE"
      rejectText="CANCEL"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      acceptButtonProps={{ sx: { bgcolor: "primary.main", textTransform: "uppercase" } }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2.5} customStyles={{ mt: 2 }}>
          <StackLayout spacing={0}>
            <RhfDatePicker
              name="nextFollowupDate"
              label="Next Followup Date"
              fullWidth
            />
          </StackLayout>
          <StackLayout spacing={0}>
            <RHFTextField
              name="remarks"
              label="Remarks"
              multiline
              minRows={4}
              placeholder="Enter remarks..."
              fullWidth
            />
          </StackLayout>
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};