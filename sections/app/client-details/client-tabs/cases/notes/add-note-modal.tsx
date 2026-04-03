"use client";

import {
  BoxLayout,
  CustomModal,
  CustomTypography,
  FormProvider,
  StackLayout,
  TextEditor,
} from "@root/components";
import { useForm } from "react-hook-form";

export interface AddNoteForm {
  note: string;
}

interface AddNoteModalProps {
  open: boolean;
  onClose: () => void;
  userName?: string;
  date?: string;
  onSubmit?: (data: AddNoteForm) => void;
}

export const AddNoteModal = ({
  open,
  onClose,
  userName = "Usman Saeed",
  date,
  onSubmit,
}: AddNoteModalProps) => {
  const methods = useForm<AddNoteForm>({
    defaultValues: { note: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  const handleClose = () => {
    reset({ note: "" });
    onClose();
  };

  const handleFormSubmit = (data: AddNoteForm) => {
    onSubmit?.(data);
    handleClose();
  };

  const displayDate =
    date ??
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  const modalTitle = (
    <BoxLayout
      customStyles={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
      <CustomTypography variant="textLgMedium" customStyles={{ color: "grayscale.800" }}>
        {userName}
      </CustomTypography>
      <CustomTypography variant="textLgMedium" customStyles={{ color: "grayscale.800" }}>
        {displayDate}
      </CustomTypography>
    </BoxLayout>
  );

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={modalTitle}
      acceptText="SAVE"
      rejectText="CANCEL"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="md"
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2} customStyles={{ mt: 2 }}>
          <TextEditor
            name="note"
            placeholder="Enter Note..."
            height="200px"
          />
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
