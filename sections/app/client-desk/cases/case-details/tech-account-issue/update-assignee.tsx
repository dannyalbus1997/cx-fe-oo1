"use client";

import {
  CustomModal,
  FormProvider,
  SearchableSelectAsync,
} from "@root/components";
import { useLazyGetUsersQuery } from "@root/services/app/settings/users/users-api";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

export interface AssigneeOption {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  label?: string;
}

export interface UpdateAssigneeFormValues {
  assignee: AssigneeOption | null;
}

export interface UpdateAssigneeModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: { assignedTo: string | null }) => void;
  currentAssignee?: { _id: string; label: string } | null;
  isLoading?: boolean;
}

function getAssigneeLabel(option: AssigneeOption | null): string {
  if (!option) return "";
  if (option.label) return option.label;
  const name = [option.firstName, option.lastName].filter(Boolean).join(" ");
  return name || option.email || "";
}

export const UpdateAssigneeModal = ({
  open,
  onClose,
  onSubmit,
  currentAssignee,
  isLoading = false,
}: UpdateAssigneeModalProps) => {
  const [lazyUsersTrigger, lazyUsersResult] = useLazyGetUsersQuery();

  const assigneeApiQuery = useMemo(
    () => [
      (args: any) => {
        const search = args?.params?.search;
        const params: Record<string, any> = { applicationType: "ADMIN_APP" };
        if (search) params.search = search;
        return lazyUsersTrigger({ params });
      },
      lazyUsersResult,
    ],
    [lazyUsersTrigger, lazyUsersResult],
  );

  const methods = useForm<UpdateAssigneeFormValues>({
    defaultValues: { assignee: null },
    mode: "onChange",
  });

  const { handleSubmit, reset, setValue } = methods;

  useEffect(() => {
    if (open && currentAssignee) {
      setValue("assignee", {
        id: currentAssignee._id,
        label: currentAssignee.label,
      });
    } else if (open) {
      setValue("assignee", null);
    }
  }, [open, currentAssignee, setValue]);

  const handleClose = () => {
    reset({ assignee: null });
    onClose();
  };

  const handleFormSubmit = (data: UpdateAssigneeFormValues) => {
    const id = data.assignee?.id ?? (data.assignee as any)?._id;
    onSubmit?.({
      assignedTo: id && id !== "unassigned" ? id : null,
    });
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Update Assignee"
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
        <SearchableSelectAsync
          name="assignee"
          label="Assignee"
          placeholder="Select assignee"
          apiQuery={assigneeApiQuery}
          getOptionLabel={(option: any) => getAssigneeLabel(option)}
          isOptionEqualToValue={(option: any, value: any) =>
            option?.id === value?.id || option?.id === value?._id
          }
          externalParams={{ applicationType: "ADMIN_APP" }}
          noOptionsText="No users found"
        />
      </FormProvider>
    </CustomModal>
  );
};
