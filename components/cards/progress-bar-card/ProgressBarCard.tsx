import {
  CustomTypography,
  StackLayout,
  CommonLinearProgress,
} from "@root/components";
import { LINEAR_PROGRESS_VARIANTS, pxToRem } from "@shared/utils";
import { ProgressBarCardPropsI } from "./ProgressBarCard.interface";

export const ProgressBarCard = (props: ProgressBarCardPropsI) => {
  const { title, progress = 0, date } = props;

  return (
    <StackLayout direction="column" spacing={1}>
      <StackLayout
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <CustomTypography variant="subtitle1" color="grey.400" fontWeight={700}>
          {title}
        </CustomTypography>
        <CustomTypography variant="subtitle1" color="grey.400">
          {progress}%
        </CustomTypography>
      </StackLayout>
      <CommonLinearProgress
        variant={LINEAR_PROGRESS_VARIANTS?.DETERMINATE}
        value={progress}
        height={pxToRem(15)}
        backgroundBarColor="grey.0"
        progressBarColor="common.yellowTail"
        customStyles={{
          borderRadius: pxToRem(5),
          "& .MuiLinearProgress-bar": {
            borderRadius: pxToRem(5),
          },
        }}
      />
      <CustomTypography variant="subtitle2" color="grey.400">
        Due by: {date}
      </CustomTypography>
    </StackLayout>
  );
};

export default ProgressBarCard;
