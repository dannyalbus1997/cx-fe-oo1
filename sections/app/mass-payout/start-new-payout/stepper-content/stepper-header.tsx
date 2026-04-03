"use client";
import { BoxLayout, CustomTypography } from "@root/components";
import type { StepperHeaderPropsI } from "./stepper-content.interface";
import { SelectedAccountSummary } from "./selected-account-summary";
import { useSelectedAccountSummary } from "./selected-account-summary/use-selected-account-summary";
import { stepperHeaderStyles } from "./stepper-header.styles";

const StepperHeader: React.FC<StepperHeaderPropsI> = ({ title, subTitle }) => {
  const summaryData = useSelectedAccountSummary();

  return (
    <BoxLayout>
      <SelectedAccountSummary data={summaryData} />

      {(title || subTitle) && (
        <BoxLayout customStyles={stepperHeaderStyles.titleWrapper}>
          <BoxLayout customStyles={stepperHeaderStyles.titleInner}>
            {title && (
              <CustomTypography
                variant="textLgBold"
                color="grayscale.800"
                customStyles={stepperHeaderStyles.titleTypography}
              >
                {title}
              </CustomTypography>
            )}
            {subTitle && (
              <CustomTypography variant="textSm" color="grayscale.600">
                {subTitle}
              </CustomTypography>
            )}
          </BoxLayout>
        </BoxLayout>
      )}
    </BoxLayout>
  );
};

export default StepperHeader;
