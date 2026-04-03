"use client";

import { DropdownButton } from "@root/components";
import type { DropdownOptionI } from "@root/components/dropdown-button/dropdown-button.interface";
import type { SxProps, Theme} from "@mui/material";
import { Box } from "@mui/material";
import { useLazyDownloadCompaniesQuery } from "@root/services/app/accounts-api/accounts-api";
import toast from "react-hot-toast";

interface AccountsDownloadDropdownProps {
  downloadParams?: Record<string, any>;
}

const AccountsDownloadDropdown = ({
  downloadParams = {},
}: AccountsDownloadDropdownProps) => {
  const [triggerDownload] = useLazyDownloadCompaniesQuery();

  const handleDownloadExcel = async (closeMenu: () => void) => {
    try {
      const blob = (await triggerDownload({
        ...downloadParams,
        format: "excel",
      }).unwrap()) as Blob;

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const filename = downloadParams?.filename || "companies";
      link.download = `${filename}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Excel file downloaded successfully!");
    } catch (error) {
      toast.error("Failed to download Excel file. Please try again.");
    } finally {
      closeMenu();
    }
  };

  const handleDownloadPDF = async (closeMenu: () => void) => {
    try {
      const blob = (await triggerDownload({
        ...downloadParams,
        format: "pdf",
      }).unwrap()) as Blob;

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const filename = downloadParams?.filename || "companies";
      link.download = `${filename}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("PDF file downloaded successfully!");
    } catch (error) {
      toast.error("Failed to download PDF file. Please try again.");
    } finally {
      closeMenu();
    }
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

export default AccountsDownloadDropdown;