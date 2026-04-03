"use client";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  StackLayout
} from "@root/components";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { STATUS_OPTIONS } from "../cases.data";

export interface ChangeStatusForm {
  status: { _id: string; label: string } | null;
  reasonForUpdation: string;
}

interface ChangeStatusModalProps {
  open: boolean;
  onClose: () => void;
  currentStatus?: string;
  onSubmit?: (data: ChangeStatusForm) => void;
}

const getStatusOption = (status: string) =>
  STATUS_OPTIONS.find((s) => s.label.toLowerCase() === status.toLowerCase()) ?? null;

export const ChangeStatusModal = ({
  open,
  onClose,
  currentStatus = "Open",
  onSubmit,
}: ChangeStatusModalProps) => {
  const initialStatus = getStatusOption(currentStatus);

  const methods = useForm<ChangeStatusForm>({
    defaultValues: {
      status: initialStatus,
      reasonForUpdation: "",
    },
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (open) {
      reset({
        status: getStatusOption(currentStatus),
        reasonForUpdation: "",
      });
    }
  }, [open, currentStatus, reset]);

  const handleClose = () => {
    reset({ status: initialStatus, reasonForUpdation: "" });
    onClose();
  };

  const handleFormSubmit = (data: ChangeStatusForm) => {
    onSubmit?.(data);
    handleClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={
        "Change Status"
      }
      acceptText="Update"
      rejectText="Cancel"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      acceptButtonProps={{ sx: { bgcolor: "primary.main", textTransform: "uppercase" } }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2.5} customStyles={{ mt: 2 }}>
          <StackLayout spacing={0}>
            <SearchableSelect
              name="status"
              label="Select Status"
              placeholder="Select Status"
              options={STATUS_OPTIONS}
              getOptionLabel={(option: { _id: string; label: string }) => option?.label}
            />
          </StackLayout>
          <StackLayout spacing={0}>
            <RHFTextField
              name="reasonForUpdation"
              multiline
              minRows={4}
              placeholder="Reason for updation"
              fullWidth
            />
          </StackLayout>
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
