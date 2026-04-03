import { Box, Typography } from "@mui/material";
import { CommonSearch } from "@root/components/common-search";
import CustomIconButton from "@root/components/buttons/IconButton";
import { ArrowRotateLeftIcon, FileExportIcon } from "@root/images";
import React from 'react'
import Image from 'next/image';
import { CustomTooltip } from '@root/components';

const DashboardHeader = () => {
  return (
    <Box
      sx={{
        minHeight: "60px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: { xs: "flex-start", md: "space-between" },
          alignItems: { xs: "flex-start", md: "center" },
          width: "100%",
          gap: { xs: 1, md: 2 },
        }}
      >
        <Box
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: "#FFFFFF",
              },
              "&.Mui-focused": {
                backgroundColor: "#FFFFFF",
              },
            },
          }}
        >
          <CommonSearch label="Search..." startAdornment endAdornment={false} />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: { xs: "flex-start", sm: "flex-end" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: { xs: 1, sm: 2 },
            flex: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "12px",
              color: "#565656",
              fontWeight: 400,
            }}
          >
            Last updated: 1/7/2026, 10:02:20 AM
          </Typography>

          <Box sx={{ display: "flex", gap: 0.5 }}>
            <CustomTooltip title="Refresh" placement="top" tooltipBgColor="common.white" tooltipTextColor="grayscale.400" isCapital={true}>
            <CustomIconButton
              onClick={() => {}}
              icon={
                <Image
                  src={ArrowRotateLeftIcon}
                  alt="Arrow Rotate Left"
                  width={20}
                  height={20}
                />
              }
              aria-label="Refresh"
              sx={{
                width: "35px",
                height: "35px",
                bgcolor: "common.white",
                border: "1px solid grayscale.500",
                borderRadius: 1,
                "&:hover": {
                  bgcolor: "common.white",
                  color: "grayscale.600",
                  cursor: "pointer",
                },
              }}
            />
            </CustomTooltip>
            <CustomTooltip title="Export" placement="top" tooltipBgColor="common.white" tooltipTextColor="grayscale.400" isCapital={true} >
            <CustomIconButton
              onClick={() => {}}
              icon={
                <Image
                  src={FileExportIcon}
                  alt="Live Streaming"
                  width={20}
                  height={20}
                />
              }
              aria-label="Export"
              sx={{
                width: "35px",
                height: "35px",
                bgcolor: "common.white",
                border: "1px solid grayscale.500",
                borderRadius: 1,
                "&:hover": {
                  bgcolor: "common.white",
                  color: "grayscale.600",
                  cursor: "pointer",
                },
              }}
            />
            </CustomTooltip>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardHeader;
