"use client";

import {
  CustomModal,
  FormProvider,
  RHFTextField,
  StackLayout,
} from "@root/components";
import { useAddNoteModal, type ViewNoteContent, type AddNoteForm } from "./use-add-notes-modal";
import type { AddNoteModalProps, UseAddNoteModalProps } from "./add-notes-modal.interface";

export type { ViewNoteContent, AddNoteForm };

export const AddNoteModal = ({
  open,
  onClose,
  companyId,
  onSuccess,
  viewContent = null,
}: AddNoteModalProps) => {
  const {
    methods,
    isViewMode,
    isLoading,
    handleSubmit,
    handleClose,
    handleFormSubmit,
  } = useAddNoteModal({
    open,
    companyId,
    onSuccess,
    viewContent,
  } as UseAddNoteModalProps);

  const onSubmit = (data: AddNoteForm) => {
    handleFormSubmit(data, onClose);
  };

  const onModalClose = () => {
    handleClose(onClose);
  };

  return (
    <CustomModal
      open={open}
      onClose={onModalClose}
      title={isViewMode ? "View Note" : "Add Note"}
      acceptText="Save"
      rejectText={isViewMode ? "Close" : "Cancel"}
      onAccept={handleSubmit(onSubmit)}
      onReject={onModalClose}
      maxWidth="sm"
      isLoading={isLoading}
      hideAcceptBtn={isViewMode}
      hideCancelBtn={isViewMode}
      isSubmitButton
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <StackLayout spacing={2}>
          <RHFTextField
            name="note"
            label="Description"
            placeholder="Enter note..."
            multiline
            rows={5}
            required={!isViewMode}
            disabled={isViewMode}
          />
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};

