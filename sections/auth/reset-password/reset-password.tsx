"use client";
import React, { useState } from "react";
import {
  Typography,
  Button,
  Link as MuiLink,
  InputAdornment,
  Box,
} from "@mui/material";
import {
  BoxLayout,
  CommonCircularProgress,
  EyeIcon,
  EyeOffIcon,
  StackLayout,
} from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";
import { PersonIcon } from "@root/images";
import Image from "next/image";
import { resetPasswordStyles } from "./reset-password.styles";
import Link from "next/link";
import { CheckCircle } from "@mui/icons-material";
import useResetPassword from "./use-reset-password";
import { paths } from "@root/path";
import { useWatch } from "react-hook-form";
// import { Check } from "@mui/icons-material";

const PasswordRequirements = ({ password }: { password: string }) => {
  const requirements = [
    {
      label: "at least 8 characters",
      check: password.length >= 8,
    },
    {
      label: "one upper case letter",
      check: /[A-Z]/.test(password),
    },
    {
      label: "one lower case letter",
      check: /[a-z]/.test(password),
    },
    {
      label: "one special character",
      check: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    },
    {
      label: "one number",
      check: /[0-9]/.test(password),
    },
    {
      label: "cannot include a period",
      check: password.length > 0 && !password.includes("."),
    },
  ];

  return (
    <Box sx={{ mt: "2px", mb: "2px" }}>
      {requirements.map((req, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: "8px",
            color: req.check ? "primary.main" : "text.secondary",
          }}
        >
          {req.check ? (
            <CheckCircle sx={{ fontSize: 25, color: "#312E81" }} />
          ) : (
            <CheckCircle
              sx={{ fontSize: 25, color: "#E3E2F5", pointerEvents: "none" }}
            />
          )}
          <Typography
            variant="textSm"
            sx={{
              color: req.check ? "primary.main" : "text.secondary",
            }}
          >
            {req.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

// const ResetPasswordSuccess = () => {
//   return (
//     <BoxLayout customStyles={resetPasswordStyles.successContainer}>
//       <Box sx={resetPasswordStyles.successIcon}>
//         <Check sx={{ fontSize: 48, color: "white" }} />
//       </Box>
//       <Typography variant="h4" sx={resetPasswordStyles.successHeading}>
//         Password Reset Successful
//       </Typography>
//       <Typography variant="textMd" sx={resetPasswordStyles.successDescription}>
//         Please check your email, and create your new password
//       </Typography>
//       <Button
//         component={Link}
//         href={paths.auth.base}
//         variant="contained"
//         sx={resetPasswordStyles.loginButton}
//       >
//         Login Now
//       </Button>
//     </BoxLayout>
//   );
// };

const ResetPassword = () => {
  const { methods, handleSubmit, onSubmit, isLoading } = useResetPassword();
  const password =
    useWatch({ control: methods.control, name: "password" }) || "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: 0,
        overflow: "auto",
        height: "100%",
      }}
    >
      <Box
        sx={{
          alignItems: "center",
          px: { xs: 2, sm: 10, md: 0, lg: 5, xl: 12 },
        }}
      >
        <BoxLayout customStyles={resetPasswordStyles.userIconContainer}>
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
            <Box sx={{ mb: 3 }}>
              <RHFTextField
                sx={{ mb: 1 }}
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                size="medium"
                EndIcon={
                  <InputAdornment position="end">
                    <Box
                      onClick={() => setShowPassword(!showPassword)}
                      sx={{ cursor: "pointer" }}
                    >
                      {showPassword ? (
                        <EyeIcon sx={{ color: "text.secondary" }} />
                      ) : (
                        <EyeOffIcon sx={{ color: "text.secondary" }} />
                      )}
                    </Box>
                  </InputAdornment>
                }
              />
              <PasswordRequirements password={password} />
            </Box>
            <RHFTextField
              sx={{ mb: 3 }}
              name="confirmPassword"
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter password"
              size="medium"
              EndIcon={
                <InputAdornment position="end">
                  <Box
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    sx={{ cursor: "pointer" }}
                  >
                    {showConfirmPassword ? (
                      <EyeIcon sx={{ color: "text.secondary" }} />
                    ) : (
                      <EyeOffIcon sx={{ color: "text.secondary" }} />
                    )}
                  </Box>
                </InputAdornment>
              }
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={resetPasswordStyles.signInButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <CommonCircularProgress size={20} />
              ) : (
                "Reset"
              )}
            </Button>
            <BoxLayout customStyles={{ textAlign: "center", mt: 1 }}>
              <Typography
                variant="body2"
                component="div"
                sx={resetPasswordStyles.registerText}
              >
                Back to <Box sx={{ display: "inline-block", width: "1px" }} />
                <MuiLink
                  component={Link}
                  href={paths.auth.base}
                  sx={resetPasswordStyles.registerLink}
                >
                  Login
                </MuiLink>
              </Typography>
            </BoxLayout>
          </StackLayout>
        </FormProvider>
      </Box>
    </Box>
  );
};

export default ResetPassword;
