"use client";

import React from "react";
import { Box, Grid2 } from "@mui/material";
import { CommonDivider } from "@root/components";
import CustomButton from "@root/components/buttons/custom-button/CustomButton";

const EmailNotifications: React.FC = () => {
  return (
    <Box>
      <CommonDivider
        customStyles={{
          mb: 2.5,
          height: "2px",
          borderWidth: "1px",
          borderColor: "primary.50",
        }}
      />
      <Grid2 container spacing={2} justifyContent="flex-end">
        <Grid2 size={{ xxs: 12, sm: 6, md: 4 }}>
          <CustomButton
            variant="commonWhite"
            color="primary"
            size="large"
            fullWidth
            onClick={() => {}}
          >
            Welcome Email
          </CustomButton>
        </Grid2>

        <Grid2 size={{ xxs: 12, sm: 6, md: 4 }}>
          <CustomButton
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={() => {}}
          >
            Password Reset Email
          </CustomButton>
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default EmailNotifications;
