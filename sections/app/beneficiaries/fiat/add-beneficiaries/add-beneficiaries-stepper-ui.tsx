"use client";

import React from "react";
import CheckIcon from "@mui/icons-material/Check";
import { Box, Typography } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useAddBeneficiaries } from "./use-add-beneficiaries";
import { steps, stepNumber } from "./add-beneficiaries-data";
import { renderStepContent } from "./stepper-content";

const AddBeneficiaries = () => {
  const { activeStep, handleNext, handleBack, goToStep, methods, isSubmitting, handleMakePayment, handleClose, beneficiaryId } = useAddBeneficiaries();

  return (
    <FormProvider {...methods}>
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
          <Typography variant="xsBold"
            color="grayscale.800"
          > Add Beneficiaries</Typography>
          <Typography variant="textMd"
            color="grayscale.500"
            sx={{ display: "block" }}
          > Select whether you're adding a corporate or individual</Typography>
        </Box>
        <Box>
          {/* Stepper UI */}
          <Box sx={{ my: 4, overflow: "auto", display: "flex", justifyContent: "center" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                width: "100%",
                maxWidth: "800px",
                gap: "10px",
              }}
            >
              {steps.map((label, index) => {
                const isCompleted = index < activeStep;
                const isActive = index === activeStep;
                const isPending = index > activeStep;

                return (
                  <React.Fragment key={label}>



                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        flex: index === steps.length - 1 ? "0 0 auto" : 1,
                        position: "relative",

                        zIndex: 2,
                        gap: "10px",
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
                          flexShrink: 0,
                          ...(isCompleted && {
                            backgroundColor: "primary.800",
                            border: "1px solid",
                            borderColor: "primary.800",
                            color: "white",
                          }),
                          ...(isActive && {
                            border: "1px solid",
                            borderColor: "primary.800",
                            backgroundColor: "white",
                          }),
                          ...(isPending && {
                            border: "1px solid",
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
                            color="primary.800"
                            variant="textSmMedium"
                          >
                            {index + 1}
                          </Typography>
                        )}
                      </Box>
                      <Box>
                        <Typography variant="textXs" color="primary.800">
                          {stepNumber[index]}
                        </Typography>

                        {/* Step Label */}
                        <Typography sx={{ display: 'block' }}
                          variant="textMdMedium"
                          color="grayscale.800"
                        >
                          {label}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Connecting Line */}
                    {index < steps.length - 1 && (
                      <Box
                        sx={{
                          flex: 1,
                          height: 2,
                          position: "relative",
                          zIndex: 1,
                          backgroundColor: isCompleted
                            ? "grayscale.300"
                            : "grayscale.300",
                          minWidth: "10px",
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </Box>
          </Box>

          {/* Step Content */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",

            }}
          >
            {renderStepContent(activeStep, {
              goToStep,
              onNext: handleNext,
              onBack: handleBack,
              activeStep,
              formData: methods.getValues(),
              isSubmitting,
              onMakePayment: handleMakePayment,
              onClose: handleClose,
              beneficiaryId
            })}
          </Box>
        </Box>
      </Box>
    </FormProvider>
  );
};

export default AddBeneficiaries;

