"use client";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  TextEditor,
  StackLayout,
} from "@root/components";
import { useForm } from "react-hook-form";
import type { AddCaseForm } from "../cases.data";
import { ASSIGNEE_OPTIONS, TYPE_OPTIONS } from "../cases.data";
import { addCaseDefaultValues, type AddCaseModalProps } from "./add-case.interface";


export const AddCaseModal = ({ open, onClose, onSubmit }: AddCaseModalProps) => {
  const methods = useForm<AddCaseForm>({
    defaultValues: addCaseDefaultValues,
    mode: "onSubmit",
  });

  const { handleSubmit, reset } = methods;

  const handleClose = () => {
    reset(addCaseDefaultValues);
    onClose();
  };

  const handleFormSubmit = (data: AddCaseForm) => {
    onSubmit?.(data);
    handleClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Add Case"
      acceptText="Create Case"
      rejectText="Cancel"
      onAccept={handleSubmit(handleFormSubmit)}
      maxWidth="md"
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
        <StackLayout spacing={2.5} customStyles={{ mt: 2 }}>
          <RHFTextField
            name="title"
            label="Title"
            placeholder="Title*"
            fullWidth
          />

          <SearchableSelect
            name="caseType"
            label="Case Type"
            required
            placeholder="Case Type*"
            options={TYPE_OPTIONS}
            getOptionLabel={(option: { _id: string; label: string }) => option?.label}
          />

          <TextEditor
            name="description"
            label="Description (Rich Text Editor)"
            placeholder="Enter Description..."
            height="180px"
          />

          <SearchableSelect
            name="assignee"
            placeholder="Assignee"
            label="Assignee"
            options={ASSIGNEE_OPTIONS}
            getOptionLabel={(option: { _id: string; label: string }) => option?.label}
          />
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
