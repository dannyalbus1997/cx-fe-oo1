"use client";

import { BoxLayout, StackLayout } from "../../layouts";
import { CustomTypography } from "../../custom-typography";
import { TimerDisplayPropsI } from "./TimerDisplay.interface";
import { timerDisplayStyles } from "./TimerDisplay.styles";

export const TimerDisplay = (props: TimerDisplayPropsI) => {
  const { formattedTime, label = "Time Left:", customStyles, children } = props;

  if (!formattedTime) return null;

  return (
    <BoxLayout customStyles={timerDisplayStyles.container(customStyles as any)}>
      <StackLayout
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
      >
        <StackLayout direction="row" alignItems="center" spacing={2}>
          <CustomTypography
            color="text.secondary"
            variant="body2"
            fontWeight={400}
          >
            {label}
          </CustomTypography>
          <CustomTypography
            color="text.secondary"
            variant="body1"
            fontWeight={600}
          >
            {formattedTime}
          </CustomTypography>
        </StackLayout>
        <BoxLayout>{children}</BoxLayout>
      </StackLayout>
    </BoxLayout>
  );
};

export default TimerDisplay;
