"use client";
import {
  CustomLabel,
  CustomModal,
  CustomTypography,
  FormProvider,
  SearchableSelect,
  StackLayout,
} from "@root/components";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { ASSIGNEE_OPTIONS } from "../cases.data";

export interface CurrentAssigneeForm {
  assignee: { _id: string; label: string; email?: string } | null;
}

interface CurrentAssigneeModalProps {
  open: boolean;
  onClose: () => void;
  currentAssignee?: string;
  currentAssigneeEmail?: string;
  currentAssigneeRole?: string;
  onSubmit?: (data: CurrentAssigneeForm) => void;
}

const getAssigneeOption = (name: string) => {
  if (!name || name === "Unassigned") return ASSIGNEE_OPTIONS[0];
  const found = ASSIGNEE_OPTIONS.find(
    (a) =>
      a.label.toLowerCase().includes(name.toLowerCase()) ||
      a._id === name.toLowerCase() ||
      a.label.split(" ")[0]?.toLowerCase() === name.toLowerCase()
  );
  return found ?? ASSIGNEE_OPTIONS[0];
};

export const CurrentAssigneeModal = ({
  open,
  onClose,
  currentAssignee = "Unassigned",
  currentAssigneeRole,
  onSubmit,
}: CurrentAssigneeModalProps) => {
  const initialAssignee = getAssigneeOption(currentAssignee);

  const methods = useForm<CurrentAssigneeForm>({
    defaultValues: { assignee: initialAssignee },
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (open) {
      reset({ assignee: getAssigneeOption(currentAssignee) });
    }
  }, [open, currentAssignee, reset]);

  const handleClose = () => {
    reset({ assignee: initialAssignee });
    onClose();
  };

  const handleFormSubmit = (data: CurrentAssigneeForm) => {
    onSubmit?.(data);
    handleClose();
  };

  const displayName = currentAssigneeRole
    ? `${currentAssignee} (${currentAssigneeRole})`
    : currentAssignee;

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title={
        <StackLayout
          justifyContent="center"
          spacing={0.5}
        >
          <CustomTypography variant="body1" customStyles={{ fontWeight: 600 }}>{displayName}</CustomTypography>
          <CustomTypography variant="body2" customStyles={{ fontWeight: 600,color:"grayscale.500" }}>
            example@example.com
          </CustomTypography>

        </StackLayout>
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
            <CustomLabel label="Change to" />
            <SearchableSelect
              name="assignee"
              placeholder="Change to"
              options={ASSIGNEE_OPTIONS}
              getOptionLabel={(option: { _id: string; label: string }) => option?.label}
            />
          </StackLayout>
        </StackLayout>
      </FormProvider>
    </CustomModal>
  );
};
