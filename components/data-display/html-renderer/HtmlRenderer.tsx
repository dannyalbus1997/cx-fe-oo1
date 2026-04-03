"use client";

import { Box } from "@mui/material";
import { HtmlRendererPropsI } from "../DataDisplay.interface";
import { pxToRem } from "@shared/utils";

export const HtmlRenderer = (props: HtmlRendererPropsI) => {
  const { htmlContent, maxHeight = "none" } = props;

  return (
    <Box
      sx={{
        color: "grey.400",
        overflow: "auto",
        maxHeight,
        my: 1,
        py: 0.5,
        wordBreak: "break-word",
        "&::-webkit-scrollbar": {
          width: 2,
          height: 2,
        },
        "& p.ql-align-center": {
          textAlign: "center",
        },
        "& p.ql-align-right": {
          textAlign: "right",
        },
        "& p.ql-align-left": {
          textAlign: "left",
        },
        "& ol": {
          paddingLeft: pxToRem(20),
        },
        "& ul": {
          paddingLeft: pxToRem(20),
        },
        "& li": {
          marginBottom: pxToRem(8),
        },
      }}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export default HtmlRenderer;
