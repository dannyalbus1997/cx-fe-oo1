"use client";

import { Button, Box } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CustomModal } from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";

export default function AddCompanyOwner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const handleAddCompanyOwner = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    methods.reset();
  };

  const handleAccept = () => {
    setIsModalOpen(false);
    methods.reset();
  };

  return (
    <>
      <Button
        variant="contained"
        onClick={handleAddCompanyOwner}
        sx={{
          textTransform: "none",
          fontSize: "14px",
          fontWeight: 500,
          padding: "8px 16px",
          borderRadius: "6px",
        }}
      >
        Add Company Owner
      </Button>
      <CustomModal
        open={isModalOpen}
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
    </>
  );
}
