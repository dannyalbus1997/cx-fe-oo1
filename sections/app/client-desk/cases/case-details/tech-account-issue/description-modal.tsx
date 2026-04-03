import { CustomModal, FormProvider, RHFTextField } from "@root/components";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export interface DescriptionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: { description: string }) => void;
  currentDescription?: string | null;
  isLoading?: boolean;
}

export interface DescriptionFormValues {
  description: string;
}

export const DescriptionModal = ({
  open,
  onClose,
  onSubmit,
  currentDescription,
  isLoading = false,
}: DescriptionModalProps) => {
  const methods = useForm<DescriptionFormValues>({
    defaultValues: { description: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset, setValue } = methods;

  useEffect(() => {
    if (open) {
      setValue("description", currentDescription ?? "");
    }
  }, [open, currentDescription, setValue]);

  const handleClose = () => {
    reset({ description: "" });
    onClose();
  };

  const handleFormSubmit = (data: DescriptionFormValues) => {
    onSubmit?.({
      description: data.description ?? "",
    });
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Update Description"
      acceptText="Update"
      rejectText="Cancel"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      isLoading={isLoading}
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <RHFTextField
          name="description"
          label="Description"
          placeholder="Description...."
          multiline
          rows={5}
        />
      </FormProvider>
    </CustomModal>
  );
};
