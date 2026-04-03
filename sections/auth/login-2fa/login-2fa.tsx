"use client";
import { Box, Button, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  BoxLayout,
  CommonCircularProgress,
  StackLayout,
} from "@root/components";
import { FormProvider } from "@root/components/rhf";
import { TwoFactorAuthenticationIcon } from "@root/images";
import Image from "next/image";
import { login2FAStyles } from "./login-2fa.styles";
import OtpInput from "./otp-input";
import useLogin2FA from "./use-login-2fa";

const Login2FA = () => {
  const { methods, handleSubmit, onSubmit, handleResendCode, isLoading } =
    useLogin2FA();
  const verificationCode = methods.watch("verificationCode");
  const isCodeComplete = verificationCode?.length === 6;
  return (
    <Box
      sx={{
        p: "0px !important",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <BoxLayout customStyles={login2FAStyles.formWrapper}>
        <BoxLayout customStyles={login2FAStyles.formContainer}>
          <BoxLayout customStyles={login2FAStyles.iconContainer}>
            <Image
              src={TwoFactorAuthenticationIcon.src}
              alt="2FA Icon"
              width={80}
              height={80}
            />
            <Typography variant="h4" sx={login2FAStyles.heading}>
              verify Your Identity
            </Typography>
            <Typography variant="textMd" sx={login2FAStyles.description}>
              Enter the 6-digit verification code from your authenticator app to
              complete your login.
            </Typography>
          </BoxLayout>

          <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
            <StackLayout direction="column">
              <OtpInput name="verificationCode" length={6} />
              <Grid container spacing={1}>
                <Grid item xs={12} sm={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={handleResendCode}
                    sx={login2FAStyles.resetButton}
                  >
                    Cancel
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={login2FAStyles.verifyButton}
                    disabled={isLoading || !isCodeComplete}
                  >
                    {isLoading ? (
                      <CommonCircularProgress size={20} />
                    ) : (
                      "Verify Code"
                    )}
                  </Button>
                </Grid>
              </Grid>

              <BoxLayout customStyles={{ textAlign: "center", my: 2 }}>
                <Typography
                  sx={login2FAStyles.helpText}
                  variant="body2"
                  fontWeight={800}
                >
                  Having trouble?{` `}
                  <Typography
                    sx={login2FAStyles.helpText}
                    variant="body2"
                    component="span"
                  >
                    Make sure your authenticator app is synced or try requesting
                    a new code.
                  </Typography>
                </Typography>
              </BoxLayout>
            </StackLayout>
          </FormProvider>
        </BoxLayout>
      </BoxLayout>
    </Box>
  );
};

export default Login2FA;

