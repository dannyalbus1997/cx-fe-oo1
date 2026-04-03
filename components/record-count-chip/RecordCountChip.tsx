"use client";
import { Box, Typography } from "@mui/material";
import { Variant } from "@mui/material/styles/createTypography";
import { CommonCircularProgress } from "../progress-bars";
import { ChipStatus } from "../chips";
import { pxToRem } from "@shared/utils";

export const RecordCountChip = (props: any) => {
  const {
    isCountLoading = false,
    totalCount = 0,
    recordName,
    color = "grey.400",
    recordNameVariant = "body1",
    chipType = "default",
    chipSize = "medium",
    chipShape = "rounded",
    chipFirst = false,
    recordNameFontWeight = 600,
  } = props;

  return (
    <Box display={"flex"} alignItems={"center"} gap={1} flexWrap={"wrap"}>
      <Box
        sx={{
          order: chipFirst ? 0 : 1,
        }}
      >
        <ChipStatus
          type={chipType}
          size={chipSize}
          sx={{
            borderRadius: chipShape === "rounded" ? pxToRem(4) : pxToRem(16),
            fontSize: pxToRem(16),
            fontWeight: 700,
          }}
          label={
            isCountLoading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <CommonCircularProgress />
              </Box>
            ) : totalCount < 10 ? (
              `0${totalCount}`
            ) : (
              totalCount
            )
          }
        />
      </Box>

      <Typography
        variant={recordNameVariant as Variant}
        sx={{
          color,
          order: chipFirst ? 1 : 0,
          lineHeight: pxToRem(26),
          letterSpacing: "0%",
          fontWeight: recordNameFontWeight,
        }}
      >
        {recordName}
      </Typography>
    </Box>
  );
};

export default RecordCountChip;
