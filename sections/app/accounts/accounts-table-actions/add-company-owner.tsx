"use client";

import { Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { CustomModal } from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";

interface AddCompanyOwnerProps {
  open: boolean;
  onClose: () => void;
}

const AddCompanyOwner = ({
  open,
  onClose,
}: AddCompanyOwnerProps) => {
  const methods = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const handleCloseModal = () => {
    onClose();
    methods.reset();
  };

  const handleAccept = () => {
    // Handle add company owner functionality here
    const formData = methods.getValues();
    console.log("Add Company Owner accepted", formData);
    onClose();
    methods.reset();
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

export default AddCompanyOwner;