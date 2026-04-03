import { BoxLayout, CustomTypography } from "@root/components";
import React from "react";

function FXRates() {
  return (
    <BoxLayout sx={{ p: 3, bgcolor: "background.default" }}>
      <CustomTypography variant="xsBold" sx={{ mb: 1 }}>
        FX Rates
      </CustomTypography>
      <CustomTypography variant="textXsMedium" color="grayscale.600">
        Configure FX rates settings here.
      </CustomTypography>
    </BoxLayout>
  );
}

export default FXRates;
