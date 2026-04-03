"use client";
import {
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import { BoxLayout, EmailIcon, StackLayout } from "@root/components";
import { FormProvider, RHFTextField } from "@root/components/rhf";
import { PersonIcon } from "@root/images";
import { paths } from "@root/path";
import Image from "next/image";
import Link from "next/link";
import { loginStyles } from "./forgot-password.styles";
import useForgotPassword from "./use-forgot-password";

const ForgotPassword = (): JSX.Element => {
  const { methods, handleSubmit, onSubmit, isLoading } = useForgotPassword();
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <BoxLayout customStyles={loginStyles.formWrapper}>
        <BoxLayout customStyles={loginStyles.formContainer}>
          <BoxLayout customStyles={loginStyles.userIconContainer}>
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
                sx={loginStyles.signInButton}
                disabled={isLoading}
              >
                {isLoading ? <CircularProgress size={20} /> : "Reset"}
              </Button>
              <BoxLayout customStyles={{ textAlign: "center", mt: 2 }}>
                <Typography
                  variant="body2"
                  component="div"
                  sx={loginStyles.registerText}
                >
                  Back to <Box sx={{ display: "inline-block", width: "1px" }} />
                  <MuiLink
                    component={Link}
                    href={paths.auth.base}
                    sx={loginStyles.registerLink}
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

export default ForgotPassword;
