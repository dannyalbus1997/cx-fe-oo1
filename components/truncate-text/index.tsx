"use client";

import { Box } from "@mui/material";
import { CustomTooltip } from "../custom-tooltip";
import { truncateText } from "@shared/utils";

export const TruncateText = (props: any) => {
  const {
    retainTextLeft,
    retainTextRight,
    text = undefined,
    customTooltipProps,
    boxProps,
    size = 20,
    isCapital = true,
  } = props;

  const checkedText = !!text ? text : "---";

  return (
    <CustomTooltip
      title={checkedText?.length > size ? checkedText : ""}
      isCapital={isCapital}
      {...customTooltipProps}
    >
      <Box {...boxProps} textTransform={isCapital ? "capitalize" : "none"}>
        {retainTextLeft}
        {truncateText(checkedText, size)}
        {retainTextRight}
      </Box>
    </CustomTooltip>
  );
};
