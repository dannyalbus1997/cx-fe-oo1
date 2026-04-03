"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

// Form values interface
export interface InviteTeamMemberFormValues {
  firstName: string;
  lastName: string;
  email: string;
  country: any | null;
  permissions: string;
}

// Validation schema
const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required("First Name is required")
    .trim()
    .min(2, "First Name must be at least 2 characters")
    .max(50, "First Name must not exceed 50 characters"),
  lastName: Yup.string()
    .required("Last Name is required")
    .trim()
    .min(2, "Last Name must be at least 2 characters")
    .max(50, "Last Name must not exceed 50 characters"),
  email: Yup.string()
    .required("Email is required")
    .email("Please enter a valid email address")
    .trim(),
  country: Yup.object()
    .nullable()
    .required("Country is required")
    .test("required", "Country is required", (value) => value !== null && value !== undefined),
  permissions: Yup.string()
    .required("Permissions is required")
    .oneOf(["Compliance", "Admin", "Support"], "Please select a valid permission"),
});

// Default values
const defaultValues: InviteTeamMemberFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  country: null,
  permissions: "",
};

interface UseInviteTeamMemberModalProps {
  onAccept?: (data: InviteTeamMemberFormValues) => void;
  onClose?: () => void;
}

export const useInviteTeamMemberModal = (props?: UseInviteTeamMemberModalProps) => {
  const { onAccept, onClose } = props || {};

  const methods = useForm<InviteTeamMemberFormValues>({
    resolver: yupResolver(validationSchema) as any,
    defaultValues,
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = (data: InviteTeamMemberFormValues) => {
    onAccept?.(data);
    reset();
    onClose?.();
  };

  const handleReset = () => {
    reset();
  };

  return {
    methods,
    handleSubmit,
    onSubmit,
    handleReset,
    validationSchema,
  };
};

