import { CustomTypography } from "../../custom-typography";
import { LogInfoPropsI } from "./LogInfo.interface";
import { pxToRem } from "@shared/utils";

export const LogInfo = (props: LogInfoPropsI) => {
  const {
    performer,
    logType,
    log,
    logColor = "text.primary",
    fontWeight = 500,
    lineHeight = pxToRem(24),
  } = props;

  return (
    <>
      <CustomTypography
        variant="body2"
        fontWeight={fontWeight}
        color={logColor}
        letterSpacing="0%"
        lineHeight={lineHeight}
      >
        {performer}{" "}
        <CustomTypography
          variant="body2"
          color="text.secondary"
          fontWeight={fontWeight}
          letterSpacing="0%"
          lineHeight={lineHeight}
          component={"span"}
        >
          {logType}{" "}
        </CustomTypography>
        <CustomTypography
          fontWeight={fontWeight}
          variant="body2"
          color={logColor}
          letterSpacing="0%"
          lineHeight={lineHeight}
          component={"span"}
        >
          {log}
        </CustomTypography>
      </CustomTypography>
    </>
  );
};

export default LogInfo;
