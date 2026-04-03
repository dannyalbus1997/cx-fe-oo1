"use client";

import { DropdownButton } from "@root/components";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import type { SxProps, Theme} from "@mui/material";
import { Box } from "@mui/material";

export default function OnboardingDownloadDropdown() {
  const handleDownloadExcel = (closeMenu: () => void) => {
    closeMenu();
  };

  const handleDownloadPDF = (closeMenu: () => void) => {
    closeMenu();
  };

  const menuSxProps: SxProps<Theme> = {
    "& .MuiPaper-root": {
      borderRadius: 2,
      boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
      mt: 1,
      minWidth: 160,
      py: 0.5,
    },
    "& .MuiMenuItem-root": {
      px: 2,
      py: 1.25,
      fontSize: "16px",
      "&:hover": {
        backgroundColor: "action.hover",
      },
      "& .MuiTypography-root": {
        color: "#000000 !important",
        fontSize: "16px",
      },
    },
  };

  const dropdownOptions: DropdownOptionI[] = [
    {
      id: 1,
      title: "Download Excel",
      handleClick: handleDownloadExcel,
      titleSx: {
        color: "#000000",
      } as SxProps<Theme>,
    },
    {
      id: 2,
      title: "Download PDF",
      handleClick: handleDownloadPDF,
      titleSx: {
        color: "#000000",
      } as SxProps<Theme>,
    },
  ];

  return (
    <Box
      sx={{
        display: "inline-block",
        "& button.MuiButton-root": {
          height: "38px !important",
          padding: "6px 10px !important",
          minHeight: "38px !important",
          color: "inherit",
        },
      }}
    >
      <DropdownButton
        dropdownName="Download"
        dropdownOptions={dropdownOptions}
        btnVariant="outlined"
        hasEndIcon={true}
        menuSxProps={menuSxProps}
      />
    </Box>
  );
}
