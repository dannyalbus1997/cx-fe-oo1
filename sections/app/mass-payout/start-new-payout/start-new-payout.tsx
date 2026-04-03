"use client";
import CheckIcon from "@mui/icons-material/Check";
import React from "react";
import { FormProvider, useFormContext } from "react-hook-form";
import { stepNumber, steps } from "./start-new-payout-data";
import { renderStepContent } from "./stepper-content";
import { useStartNewPayout } from "./use-start-new-payout";
import { startNewPayoutStyles } from "./start-new-payout.styles";
import { BoxLayout, CustomTypography, Button } from "@root/components";

function StepperButtons({
  activeStep,
  handleNext,
  handleBack,
  handleCancel,
  onSubmit,
  isSubmitting = false,
}: {
  activeStep: number;
  handleNext: () => void;
  handleBack: () => void;
  handleCancel: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}) {
  const { watch } = useFormContext();
  const paymentDetailsCanContinue = watch("paymentDetailsCanContinue");
  const addBeneficiaries = watch("addBeneficiaries");
  const uploadedFile = watch("uploadedFile");
  const selectedBeneficiaries = watch("selectedBeneficiaries") ?? [];

  const addBeneficiariesCanContinue =
    addBeneficiaries === "uploadFile"
      ? !!uploadedFile
      : addBeneficiaries === "addManually"
        ? selectedBeneficiaries?.length > 0
        : false;

  const isContinueDisabled =
    activeStep === 1
      ? !addBeneficiaries || !addBeneficiariesCanContinue
      : activeStep === 2 && !paymentDetailsCanContinue;

  const isSubmitStep = activeStep === steps?.length - 1;
  const isNextDisabled = isSubmitStep ? isSubmitting : isContinueDisabled;

  return (
    <BoxLayout customStyles={startNewPayoutStyles?.buttonsContainer}>
      <Button
        variant="outlined"
        onClick={activeStep > 0 ? handleBack : handleCancel}
        disabled={isSubmitting}
        sx={startNewPayoutStyles?.cancelButton}
      >
        {activeStep === 0 ? "Cancel" : "Back"}
      </Button>
      <Button
        onClick={isSubmitStep ? onSubmit : handleNext}
        variant="contained"
        disabled={isNextDisabled}
        sx={startNewPayoutStyles?.nextButton}
      >
        {isSubmitStep && isSubmitting ? "Submitting..." : isSubmitStep ? "Submit" : "Continue"}
      </Button>
    </BoxLayout>
  );
}

export function StartNewPayout() {
  const { handleCancel, activeStep, handleNext, handleBack, methods, onSubmit, massPayoutId, isSubmitting } = useStartNewPayout();
  

  return (
    <FormProvider {...methods}>
      <BoxLayout customStyles={startNewPayoutStyles?.mainContainer}>
          <BoxLayout customStyles={startNewPayoutStyles?.stepperContainer}>
            <BoxLayout customStyles={startNewPayoutStyles?.stepperWrapper}>
              {steps?.map((label, index) => {
                const isCompleted = index < activeStep;
                const isActive = index === activeStep;
                const isPending = index > activeStep;

                return (
                  <React.Fragment key={label}>
                    <BoxLayout
                      customStyles={startNewPayoutStyles?.stepItem?.(index === steps.length - 1)}
                    >
                      <BoxLayout
                        customStyles={startNewPayoutStyles?.stepCircle?.(isCompleted, isActive, isPending)}
                      >
                        {isCompleted ? (
                          <CheckIcon sx={startNewPayoutStyles?.checkIcon} />
                        ) : isActive ? (
                          <BoxLayout customStyles={startNewPayoutStyles?.activeStepDot} />
                        ) : (
                          <CustomTypography
                            color="primary.800"
                            variant="textSmMedium"
                          >
                            {index + 1}
                          </CustomTypography>
                        )}
                      </BoxLayout>
                      <BoxLayout>
                        <CustomTypography variant="textXs" color="primary.800">
                          {stepNumber[index]}
                        </CustomTypography>
                        <CustomTypography
                          variant="textMdMedium"
                          color="grayscale.800"
                        >
                          {label}
                        </CustomTypography>
                      </BoxLayout>
                    </BoxLayout>

                    {index < steps.length - 1 && (
                      <BoxLayout
                        customStyles={startNewPayoutStyles?.connectingLine?.(isCompleted)}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </BoxLayout>
          </BoxLayout>

          <BoxLayout customStyles={startNewPayoutStyles?.contentContainer}>
            {renderStepContent(activeStep, massPayoutId)}
            <StepperButtons
              activeStep={activeStep}
              handleNext={handleNext}
              handleBack={handleBack}
              handleCancel={handleCancel}
              onSubmit={onSubmit}
              isSubmitting={isSubmitting}
            />
          </BoxLayout>
      </BoxLayout>
    </FormProvider>
  );
}
