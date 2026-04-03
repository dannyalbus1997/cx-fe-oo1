"use client";

import React from "react";
import { Box, Stack } from "@mui/material";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  CountrySelect,
  SearchableSelect,
} from "@root/components";
import { useInviteTeamMemberModal } from "./use-invite-team-member-modal";

interface InviteTeamMemberModalProps {
  open: boolean;
  onClose: () => void;
  onAccept?: (data: any) => void;
}

const InviteTeamMemberModal: React.FC<InviteTeamMemberModalProps> = ({
  open,
  onClose,
  onAccept,
}) => {
  const { methods, handleSubmit, onSubmit } = useInviteTeamMemberModal({
    onAccept,
    onClose,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Invite Team Member"
      acceptText="Invite"
      onAccept={handleSubmit(onSubmit)}
      acceptButtonProps={{ color: "primary" }}
      size="medium"
    >
      <Box>
        <FormProvider methods={methods}>
          <Stack>
            <RHFTextField
              sx={{ mb: 2 }}
              name="firstName"
              label="First Name"
              placeholder="Enter first name"
              required
              size="small"
            />
            <RHFTextField
              sx={{ mb: 2 }}
              name="lastName"
              label="Last Name"
              placeholder="Enter last name"
              required
              size="small"
            />
            <RHFTextField
              sx={{ mb: 2 }}
              name="email"
              label="Email"
              type="email"
              placeholder="Enter email"
              required
              size="small"
            />
            <CountrySelect name="country" required />
            <Box sx={{ my: 2 }}>
              <SearchableSelect
                name="permissions"
                placeholder="Select"
                label="Permissions"
                options={["Compliance", "Admin", "Support"]}
                required
                getOptionLabel={(option) => option as string}
              size="small"
              />
            </Box>
          </Stack>
        </FormProvider>
      </Box>
    </CustomModal>
  );
};

export default InviteTeamMemberModal;
