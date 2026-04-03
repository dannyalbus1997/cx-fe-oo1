import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  StackLayout,
} from "@root/components";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { STATUS_OPTIONS } from "../../cases.data";

export type StatusOption = (typeof STATUS_OPTIONS)[number];

export interface UpdateStatusFormValues {
  status: StatusOption | null;
  reason: string;
}

export interface UpdateStatusModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: { status: string; reason: string }) => void;
  currentStatus?: string | null;
  currentReason?: string | null;
  isLoading?: boolean;
}

export const UpdateStatusModal = ({
  open,
  onClose,
  onSubmit,
  currentStatus,
  currentReason,
  isLoading = false,
}: UpdateStatusModalProps) => {
  const methods = useForm<UpdateStatusFormValues>({
    defaultValues: { status: null, reason: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset, watch, setValue } = methods;
  const selectedStatus = watch("status");

  useEffect(() => {
    if (open) {
      if (currentStatus) {
        const option =
          STATUS_OPTIONS.find((o) => o._id === currentStatus) ?? null;
        setValue("status", option);
      }
      setValue("reason", currentReason ?? "");
    }
  }, [open, currentStatus, currentReason, setValue]);

  const handleClose = () => {
    reset({ status: null, reason: "" });
    onClose();
  };

  const handleFormSubmit = (data: UpdateStatusFormValues) => {
    onSubmit?.({
      status: data.status?._id ?? "",
      reason: data.reason ?? "",
    });
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Update Status"
      acceptText="Update"
      rejectText="Cancel"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      isLoading={isLoading}
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
      acceptButtonDisabled={!selectedStatus}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2.5}>
          <SearchableSelect
            name="status"
            label="Status"
            placeholder="Select status"
            options={STATUS_OPTIONS}
            getOptionLabel={(option) => option?.label ?? ""}
          />
          <RHFTextField
            name="reason"
            label="Reason For Updation"
            multiline
            rows={4}
          />
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
