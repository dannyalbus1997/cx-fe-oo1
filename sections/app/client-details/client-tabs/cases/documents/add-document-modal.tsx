"use client";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  StackLayout,
  UploadFileForSlide,
} from "@root/components";
import { useForm } from "react-hook-form";

export interface AddDocumentForm {
  fileName: string;
  file: File | null;
}

interface AddDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: { fileName: string; file?: File | null }) => void;
}

export const AddDocumentModal = ({
  open,
  onClose,
  onSubmit,
}: AddDocumentModalProps) => {
  const methods = useForm<AddDocumentForm>({
    defaultValues: { fileName: "", file: null },
    mode: "onChange",
  });

  const { handleSubmit, reset, watch } = methods;
  const selectedFile = watch("file");

  const handleClose = () => {
    reset({ fileName: "", file: null });
    onClose();
  };

  const handleFormSubmit = (data: AddDocumentForm) => {
    onSubmit?.({ fileName: data.fileName, file: data.file });
    handleClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Add Document"
      acceptText="UPLOAD"
      rejectText="CANCEL"
      onAccept={handleSubmit(handleFormSubmit)}
      onReject={handleClose}
      maxWidth="sm"
      acceptButtonProps={{
        sx: { bgcolor: "primary.main", textTransform: "uppercase" },
      }}
      acceptButtonDisabled={!selectedFile}
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2.5} customStyles={{ mt: 2 }}>
          <StackLayout spacing={0}>
            <RHFTextField
              name="fileName"
              placeholder="File Name"
              fullWidth
            />
          </StackLayout>
          <StackLayout spacing={0}>
            <UploadFileForSlide
              name="file"
              label=""
              accept="application/pdf,image/jpeg,image/png,image/jpg"
              labelText="Drag and drop files here, or click to select files"
              subLabelText="Max size: 3MB. Supported: JPG, PNG and PDF"
            />
          </StackLayout>
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
