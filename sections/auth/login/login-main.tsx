"use client";
import { Box, InputAdornment, Link as MuiLink, Typography } from "@mui/material";
import {
  BoxLayout,
  EmailIcon,
  EyeIcon,
  EyeOffIcon,
  StackLayout,
} from "@root/components";
import PasswordIcon from "@root/components/icons/passwordIcon";
import { FormProvider, RHFTextField, RhfCheckbox } from "@root/components/rhf";
import { PersonIcon } from "@root/images";
import { paths } from "@root/path";
import Image from "next/image";
import Link from "next/link";
import { loginStyles } from "./login-styles";
import useLogin from "./use-login";
import LoadingButton from "@mui/lab/LoadingButton";

const Login = () => {
  const { methods, handleSubmit, onSubmit, showPassword,isLoading, setShowPassword } =
    useLogin();

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: 0,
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

            <Typography variant="xsMedium">Login to your account</Typography>
            <Typography variant="textMd">
              Enter your details to login.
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
              <RHFTextField
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                StartIcon={
                  <InputAdornment position="start">
                    <PasswordIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                }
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
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  my: 1,
                }}
              >
                <RhfCheckbox name="keepLoggedIn" label="Keep me logged in" />
                <MuiLink component={Link} href={paths.auth.forgotPassword}>
                  <Typography variant="textSmMedium">
                    Forgot Password
                  </Typography>
                </MuiLink>
              </BoxLayout>
              <LoadingButton
                type="submit"
                variant="contained"
                fullWidth
                loading={isLoading}
                loadingPosition="center"
                sx={loginStyles.signInButton}
              >
                Sign In
              </LoadingButton>
              <BoxLayout customStyles={{ textAlign: "center", mt: 2 }}>
                <Typography
                  variant="body2"
                  component="div"
                  sx={loginStyles.registerText}
                >
                  Don&apos;t have an account?{" "}
                  <Box sx={{ display: "inline-block", width: "1px" }} />
                  <MuiLink
                    component={Link}
                    href="/signup"
                    sx={loginStyles.registerLink}
                  >
                    Register Here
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

export default Login;
