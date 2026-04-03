import { BoxLayout, CustomTypography } from "@root/components";
import React from "react";

function AccountTypes() {
  return (
    <BoxLayout sx={{ p: 3, bgcolor: "background.default" }}>
      <CustomTypography variant="xsBold" sx={{ mb: 1 }}>
        Account Types
      </CustomTypography>
      <CustomTypography variant="textXsMedium" color="grayscale.600">
        Configure account types settings here.
      </CustomTypography>
    </BoxLayout>
  );
}

export default AccountTypes;
