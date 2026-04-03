"use client";
import { Box, Button, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  BoxLayout,
  CommonCircularProgress,
  StackLayout,
} from "@root/components";
import { FormProvider } from "@root/components/rhf";
import { CheckYourEmailIcon } from "@root/images";
import Image from "next/image";
import { checkYourEmailStyles } from "./check-your-email.styles";
import OtpInput from "./otp-input";
import useCheckYourEmail from "./use-check-your-email";

const CheckYourEmail = () => {
  const { methods, handleSubmit, onSubmit, handleResetCode, isLoading, resetCodeLoading } =
    useCheckYourEmail();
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
      <BoxLayout customStyles={checkYourEmailStyles.formWrapper}>
        <BoxLayout customStyles={checkYourEmailStyles.formContainer}>
          <BoxLayout customStyles={checkYourEmailStyles.iconContainer}>
            <Image
              src={CheckYourEmailIcon.src}
              alt="Send Icon"
              width={80}
              height={80}
            />
            <Typography variant="h4" sx={checkYourEmailStyles.heading}>
              Check Your Email
            </Typography>
            <Typography variant="textMd" sx={checkYourEmailStyles.description}>
              We've sent a 6-digit verification code to your registered email.
              Please enter it below to proceed.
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
                    onClick={handleResetCode}
                    sx={checkYourEmailStyles.resetButton}
                    disabled={resetCodeLoading}
                  >
                    {resetCodeLoading ? (
                      <CommonCircularProgress size={20} />
                    ) : (
                      "Reset Code..."
                    )}
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={checkYourEmailStyles.verifyButton}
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
                  sx={checkYourEmailStyles.helpText}
                  variant="body2"
                  fontWeight={800}
                >
                  Didn't get the code?{` `}
                  <Typography
                    sx={checkYourEmailStyles.helpText}
                    variant="body2"
                    component="span"
                  >
                    Make sure your device has network access or try requesting
                    again.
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

export default CheckYourEmail;
