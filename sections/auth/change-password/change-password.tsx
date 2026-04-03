"use client";
import React from "react";
import {
  Typography,
  Button,
  Link as MuiLink,
  InputAdornment,
  Box,
} from "@mui/material";
import { BoxLayout, StackLayout, EmailIcon } from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";
import { PersonIcon } from "@root/images";
import Image from "next/image";
import { changePasswordStyles } from "./change-password.styles";
import Link from "next/link";
// import { EmailOutlined, LockOutlined } from "@mui/icons-material";
import useChangePassword from "./use-change-password";
// import PasswordIcon from "@root/components/icons/passwordIcon";
import { paths } from "@root/path";

const ChangePassword = () => {
  const { methods, handleSubmit, onSubmit } = useChangePassword();
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: "24px",
        minHeight: 0,
        overflow: "hidden",
        height: "100%",
      }}
    >
      <BoxLayout customStyles={changePasswordStyles.formWrapper}>
        <BoxLayout customStyles={changePasswordStyles.formContainer}>
          <BoxLayout customStyles={changePasswordStyles.userIconContainer}>
            <Image
              src={PersonIcon.src}
              alt="Register Here"
              width={80}
              height={80}
            />

            <Typography variant="xsMedium">Reset Password</Typography>
            <Typography variant="textMd">
              Confirm your email to receive link
            </Typography>
          </BoxLayout>

          <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
            <StackLayout direction="column">
              <RHFTextField
                sx={{ mb: 3 }}
                name="email"
                label="Email"
                type="email"
                placeholder="Email"
                size="medium"
                StartIcon={
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                }
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={changePasswordStyles.signInButton}
              >
                Reset
              </Button>
              <BoxLayout customStyles={{ textAlign: "center", mt: 2 }}>
                <Typography
                  variant="body2"
                  component="div"
                  sx={changePasswordStyles.registerText}
                >
                  Back to <Box sx={{ display: "inline-block", width: "1px" }} />
                  <MuiLink
                    component={Link}
                    href={paths.auth.base}
                    sx={changePasswordStyles.registerLink}
                  >
                    Login
                  </MuiLink>
                </Typography>
              </BoxLayout>
            </StackLayout>
          </FormProvider>
        </BoxLayout>
      </BoxLayout>
    </Box>
  );
};

export default ChangePassword;
