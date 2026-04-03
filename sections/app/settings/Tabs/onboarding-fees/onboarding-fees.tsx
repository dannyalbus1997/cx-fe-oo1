import { BoxLayout, CustomTypography } from "@root/components";
import React from "react";

function OnboardingFees() {
  return (
    <BoxLayout sx={{ p: 3, bgcolor: "background.default" }}>
      <CustomTypography variant="xsBold" sx={{ mb: 1 }}>
        Onboarding Fees
      </CustomTypography>
      <CustomTypography variant="textXsMedium" color="grayscale.600">
        Configure onboarding fees settings here.
      </CustomTypography>
    </BoxLayout>
  );
}

export default OnboardingFees;
