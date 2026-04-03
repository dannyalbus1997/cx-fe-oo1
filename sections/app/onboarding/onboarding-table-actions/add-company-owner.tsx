"use client";

import { Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { CustomModal } from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";
import { useSendInvitationMutation } from "@root/services/delegates/delegates-api";
import toast from "react-hot-toast";
// import { getLocalStorage } from "@root/utils";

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
});

interface AddCompanyOwnerProps {
  open: boolean;
  onClose: () => void;
}

// Helper function to extract companyId from localStorage value
// const extractCompanyId = (value: any): string | null => {
//   if (!value) return null;
  
//   if (typeof value === "string") return value;
  
//   if (typeof value === "object" && value !== null && !Array.isArray(value)) {
//     // Check for nested id property
//     if (value.id) return String(value.id);
//     // Check for Redux persisted state structure
//     if (value.auth?.user?.companyId) return String(value.auth.user.companyId);
//     if (value.auth?.user?.company?.id) return String(value.auth.user.company.id);
//   }
  
//   return String(value);
// };

// Helper function to get companyId from localStorage
// const getCompanyIdFromStorage = (): string | null => {
//   // Priority order: direct keys first, then nested structures
//   const keys = [
//     "companyId",
//     "selectedCompanyId",
//     "company",
//     "selectedCompany",
//     "root",
//   ];
  
//   for (const key of keys) {
//     const value = getLocalStorage(key);
//     const companyId = extractCompanyId(value);
//     if (companyId) return companyId;
//   }
  
//   return null;
// };

export default function AddCompanyOwner({
  open,
  onClose,
}: AddCompanyOwnerProps) {

  const [sendInvitation, { isLoading }] = useSendInvitationMutation();

  const methods = useForm({
    resolver: yupResolver(validationSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
    mode: "onChange",
  });

  const { handleSubmit } = methods;

  const handleCloseModal = () => {
    if (!isLoading) {
      onClose();
      methods.reset();
    }
  };
 
  const onSubmit = async (data: { firstName: string; lastName: string; email: string }) => {
    try {
      // const companyId = getCompanyIdFromStorage();
   
      const payload = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim(),
      };

      const response = await sendInvitation(payload).unwrap();
      toast.success(response.message);
      
      handleCloseModal();
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };

  const handleAccept = () => {
    handleSubmit(onSubmit)();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleCloseModal}
      title="Add Company Owner"
      acceptText="Invite"
      rejectText="Cancel"
      onAccept={handleAccept}
      onReject={handleCloseModal}
      acceptButtonProps={{ color: "primary" }}
      isLoading={isLoading}
      acceptButtonDisabled={isLoading}
    >
      <FormProvider methods={methods}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <RHFTextField
            name="firstName"
            label="First Name"
            placeholder="Enter first name"
            fullWidth
            size="small"
          />
          <RHFTextField
            name="lastName"
            label="Last Name"
            placeholder="Enter last name"
            fullWidth
            size="small"
          />
          <RHFTextField
            name="email"
            label="Email"
            type="email"
            placeholder="Enter email"
            fullWidth
            size="small"
          />
        </Box>
      </FormProvider>
    </CustomModal>
  );
}
