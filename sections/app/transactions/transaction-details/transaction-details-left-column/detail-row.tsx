"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { CustomSkeleton } from "@root/components";
import { detailRowSx } from "./transaction-details-left-column.styles";

export interface DetailRowProps {
  label: string;
  value?: string | number;
  isLoading: boolean;
  skeletonWidth?: number;
}

const DetailRow: React.FC<DetailRowProps> = ({
  label,
  value,
  isLoading,
  skeletonWidth = 140,
}) => {
  return (
    <Box sx={detailRowSx}>
      <Typography variant="textXs" color="grayscale.400">
        {label}
      </Typography>
      {isLoading ? (
        <CustomSkeleton width={skeletonWidth} height={20} />
      ) : (
        <Typography variant="textSmMedium" color="grayscale.600">
          {value ?? "-"}
        </Typography>
      )}
    </Box>
  );
};

export default DetailRow;
