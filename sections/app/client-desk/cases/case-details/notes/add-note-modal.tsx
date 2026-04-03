"use client";

import {
  CustomModal,
  CustomTypography,
  FormProvider,
  RHFTextField,
  StackLayout,
} from "@root/components";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export interface AddNoteForm {
  note: string;
}

export interface ViewNoteContent {
  note: string;
  uploadedBy?: string;
  uploadedAt?: string;
}

interface AddNoteModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: AddNoteForm) => void;
  isLoading?: boolean;
  viewContent?: ViewNoteContent | null;
}

export const AddNoteModal = ({
  open,
  onClose,
  onSubmit,
  isLoading = false,
  viewContent = null,
}: AddNoteModalProps) => {
  const isViewMode = Boolean(viewContent);

  const methods = useForm<AddNoteForm>({
    defaultValues: { note: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset, setValue } = methods;

  useEffect(() => {
    if (!open) {
      reset({ note: "" });
      return;
    }
    if (isViewMode && viewContent?.note != null) {
      setValue("note", viewContent.note);
    } else {
      reset({ note: "" });
    }
  }, [open, isViewMode, viewContent?.note, setValue, reset]);

  const handleClose = () => {
    reset({ note: "" });
    onClose();
  };

  const handleFormSubmit = (data: AddNoteForm) => {
    onSubmit?.(data);
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={isViewMode ? "View Note" : "Add Note"}
      acceptText="Save"
      rejectText={isViewMode ? "Close" : "Cancel"}
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      isLoading={isLoading}
      hideAcceptBtn={isViewMode}
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2} customStyles={{ mt: 2 }}>
          {isViewMode &&
            (viewContent?.uploadedBy || viewContent?.uploadedAt) && (
              <StackLayout direction="row" spacing={1}>
                {viewContent?.uploadedAt && (
                  <CustomTypography variant="caption" color="text.secondary">
                    {viewContent.uploadedAt}
                    {viewContent?.uploadedBy ? " · " : ""}
                  </CustomTypography>
                )}
                {viewContent?.uploadedBy && (
                  <CustomTypography variant="caption" color="text.secondary">
                    {viewContent.uploadedBy}
                  </CustomTypography>
                )}
              </StackLayout>
            )}
          <RHFTextField
            name="note"
            placeholder="Enter Note..."
            multiline
            rows={4}
            disabled={isViewMode}
          />
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
