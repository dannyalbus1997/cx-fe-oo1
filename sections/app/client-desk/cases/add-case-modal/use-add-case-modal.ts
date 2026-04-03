"use client";

import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import type { AddCaseForm } from "../cases.data";
import {
  addCaseDefaultValues,
  type AddCaseModalProps,
} from "./add-case.interface";
import { useLazyGetUsersQuery } from "@root/services/app/settings/users/users-api";
import { useAddCaseMutation } from "@root/services/app/cases-api/cases-api";
import { UserRoles } from "@root/enums/user-roles.enum";

const addCaseSchema = yup.object({
  client: yup.mixed().required("Client is required"),
  caseType: yup.mixed().required("Case type is required"),
  title: yup.string().trim().required("Title is required"),
  description: yup.string().trim().optional(),
  attachment: yup.mixed().nullable().optional(),
  assignee: yup.mixed().nullable().optional(),
  isShared: yup.boolean().optional(),
});
const addCaseSchema1 = yup.object({
  caseType: yup.mixed().required("Case type is required"),
  title: yup.string().trim().required("Title is required"),
  description: yup.string().trim().optional(),
  attachment: yup.mixed().nullable().optional(),
});
export const useAddCaseModal = ({
  onClose,
  userRole,
}: Pick<AddCaseModalProps, "onClose"> & { userRole: string }) => {
  const [addCase, { isLoading: isSubmitting }] = useAddCaseMutation();

  const methods = useForm<AddCaseForm>({
    defaultValues: addCaseDefaultValues,
    mode: "onSubmit",
    resolver: yupResolver(
      userRole === UserRoles.SUPER_ADMIN
        ? (addCaseSchema as yup.AnyObjectSchema)
        : (addCaseSchema1 as yup.AnyObjectSchema),
    ) as any,
  });

  const [lazyUsersTrigger, lazyUsersResult] = useLazyGetUsersQuery();

  const clientApiQuery: any = [
    (args: any) => {
      const search = args?.params?.search;
      const params: Record<string, any> = {
        applicationType: "CORPORATE_APP",
        meta: false,
      };
      if (search) params.search = search;
      return lazyUsersTrigger({ params });
    },
    lazyUsersResult,
  ];

  const assigneeApiQuery: any = [
    (args: any) => {
      const search = args?.params?.search;
      const params: Record<string, any> = {
        applicationType: "ADMIN_APP",
        meta: false,
      };
      if (search) params.search = search;
      return lazyUsersTrigger({ params });
    },
    lazyUsersResult,
  ];

  const { handleSubmit, reset } = methods;

  const handleClose = () => {
    reset(addCaseDefaultValues);
    onClose();
  };

  const handleFormSubmit = async (
    data: AddCaseForm & { transactionIds?: string[] },
  ) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append(
      "caseType",
      data.caseType?._id || data.caseType?.label || "",
    );
    formData.append("description", data.description || "");

    if (data.attachment && (data.attachment as any)?.name) {
      formData.append("files", data.attachment as any);
    }

    if (data.assignee?.id) {
      formData.append("assignedTo", data.assignee.id);
    }

    if (data.client?.id) {
      formData.append("clientId", data.client.id);
    }

    if (data.transactionIds?.length) {
      formData.append("transactionIds", JSON.stringify(data.transactionIds));
    }

    formData.append("isShared", String(data?.isShared ?? false));

    try {
      await addCase(formData).unwrap();
      toast.success("Case created successfully");
      handleClose();
    } catch (error: any) {
      const message =
        error?.data?.message ||
        (Array.isArray(error?.data?.errors) && error.data.errors[0]) ||
        "Failed to create case";
      toast.error(message);
    }
  };

  return {
    methods,
    clientApiQuery,
    assigneeApiQuery,
    isSubmitting,
    handleSubmit,
    handleFormSubmit,
    handleClose,
  };
};
