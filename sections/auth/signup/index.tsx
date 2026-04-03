"use client";
import FormProvider from "@components/rhf/FormProvider";
import CheckIcon from "@mui/icons-material/Check";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { MainCosmonyxLogo, thumbUpImage } from "@root/images";
import { paths } from "@root/path";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { steps } from "./signup-data";
import { renderStepContent } from "./signup-stapper";
import { useSignup } from "./use-signup";

export default function SignupPage() {
  const {
    methods,
    activeStep,
    isSubmitted,
    isLoading,
    isEmailExistsLoading,
    isInviteSignup,
    handleNext,
    handleBack,
    onSubmit,
  } = useSignup();

  const router = useRouter();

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
      }}
    >
      <Box>
        <Image
          src={MainCosmonyxLogo.src}
          alt="MainCosmonyxLogo"
          width={195}
          height={43}
        />

        <Box sx={{ my: 4, overflow: "auto" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              position: "relative",
              width: "95%",
              px: { xs: 0, sm: 0 },
            }}
          >
            {steps.map((label, index) => {
              const isCompleted = isSubmitted || index < activeStep;
              const isActive = !isSubmitted && index === activeStep;
              const isPending = !isSubmitted && index > activeStep;

              return (
                <React.Fragment key={label}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flex: index === steps.length - 1 ? "0 0 auto" : 1,
                      position: "relative",
                      zIndex: 2,
                      minWidth: { xs: 80, sm: 100 },
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        ...(isCompleted && {
                          backgroundColor: "primary.800",
                          border: "2px solid",
                          borderColor: "primary.800",
                          color: "white",
                        }),
                        ...(isActive && {
                          border: "2px solid",
                          borderColor: "primary.800",
                          backgroundColor: "white",
                        }),
                        ...(isPending && {
                          border: "2px solid",
                          borderColor: "primary.800",
                          backgroundColor: "white",
                        }),
                      }}
                    >
                      {isCompleted ? (
                        <CheckIcon
                          sx={{
                            fontSize: 28,
                            color: "white",
                          }}
                        />
                      ) : isActive ? (
                        <Box
                          sx={{
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            backgroundColor: "primary.800",
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            color: "primary.800",
                          }}
                        >
                          {index + 1}
                        </Typography>
                      )}
                    </Box>

                    {/* Step Number Text */}
                    <Typography
                      variant="textSmMedium"
                      sx={{
                        color: "primary.800",
                        mt: 0.75,
                        textAlign: "center",
                      }}
                    >
                      Step {index + 1}
                    </Typography>

                    {/* Step Label */}
                    <Typography
                      variant="textMdMedium"
                      sx={{
                        mt: 0.25,
                        textAlign: "center",
                        maxWidth: { xs: 70, sm: 200 },
                        color: "grayscale.800",
                      }}
                    >
                      {label}
                    </Typography>
                  </Box>

                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <Box
                      sx={{
                        flex: 1,
                        height: 2,
                        mx: { xs: 0.25, sm: 0.5 },
                        position: "relative",
                        top: 20,
                        zIndex: 1,
                        backgroundColor: isCompleted
                          ? "grayscale.800"
                          : "grayscale.200",
                        backgroundImage: isCompleted
                          ? "none"
                          : "repeating-linear-gradient(90deg, transparent, transparent 3px, grayscale.200 3px, grayscale.200 6px)",
                        maxWidth: { xs: 40, sm: 60 },
                      }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </Box>
        </Box>
      </Box>
      {isSubmitted && activeStep === 3 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            textAlign: "center",
            px: 3,
          }}
        >
          {/* Character Illustration */}
          <Box
            sx={{
              width: 140,
              height: 140,
              mb: 8,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              src={thumbUpImage.src}
              alt="thumbUp"
              width={226}
              height={226}
            />
          </Box>

          <Typography
            variant="mdBold"
            sx={{
              mb: 2,
              color: "grayscale.800",
              textAlign: "center",
            }}
          >
            Account Verifications
          </Typography>
          <Typography
            variant="xlMedium"
            sx={{
              color: "text.secondary",
              maxWidth: "500px",
              textAlign: "center",
            }}
          >
            We're currently reviewing your details, and you'll receive a
            follow-up email shortly with instructions to verify your account
          </Typography>
        </Box>
      ) : (
        <FormProvider
          style={{
            display: "flex",
            flexDirection: "column",
            height: "78%",
            minHeight: 0,
            overflow: "hidden",
          }}
          methods={methods}
          onSubmit={onSubmit}
        >
          <Box sx={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
            {renderStepContent(activeStep, {
              isEmailExistsLoading,
              isInviteSignup,
            })}
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: "16px",
            }}
          >
            <Button
              variant="outlined"
              onClick={
                activeStep > 0
                  ? () => handleBack()
                  : () => {
                      router.push(paths.auth.base);
                    }
              }
              sx={{
                minWidth: 120,
                borderColor: "grey.300",
                color: "text.primary",
              }}
            >
              {activeStep === 0 ? "Cancel" : "Back"}
            </Button>
            {activeStep < steps.length - 1 && (
              <Button
                onClick={handleNext}
                variant="contained"
                disabled={isEmailExistsLoading}
                sx={{
                  minWidth: 120,
                }}
                endIcon={isLoading ? <CircularProgress size={20} /> : undefined}
              >
                Next
              </Button>
            )}
            {activeStep === steps.length - 1 && (
              <Button
                type="submit"
                variant="contained"
                disabled={isLoading}
                sx={{
                  minWidth: 120,
                }}
              >
                {isLoading ? "Submitting..." : "Submit"}
              </Button>
            )}
          </Box>
        </FormProvider>
      )}
    </Box>
  );
}
