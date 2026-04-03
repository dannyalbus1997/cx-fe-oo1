"use client";

import { Button, Stack } from "@mui/material";
import React from "react";
import { Box, Typography } from "@mui/material";
import { DropdownButton } from "@root/components/dropdown-button";
import { CommonCard, HorizontalTabs } from "@root/components";
import { TEAMS_PROFILE_TABS_ARRAY } from "./teams-profile.data";
import { ActiveUsersTab, AllUsersTab, InActiveUsersTab } from "./tabs";
import { useRouter } from "next/navigation";
import { useLazyDownloadUsersQuery } from "@root/services/users-api";
import { downloadFile } from "@root/utils/helper/download-file";
import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "@root/utils/constants/file";
import { errorSnackbar, successSnackbar } from "@root/utils/libs";

function TeamsProfilesTab() {
  const router = useRouter();
  const [downloadUsers] = useLazyDownloadUsersQuery();

  const handleDownload = async (format: "excel" | "pdf", closeMenu: () => void) => {
    try {
      closeMenu();
      
      const urlParams = new URLSearchParams();
      urlParams.append("format", format);
      urlParams.append("applicationType", "CORPORATE_APP");
      urlParams.append("filename", "users");

      const blob = await downloadUsers({ queryString: urlParams.toString() }).unwrap();
      
      const fileExtension = format === "excel" ? "xlsx" : "pdf";
      const fileName = `users-${new Date().getTime()}.${fileExtension}`;
      const mimeType = format === "excel" 
        ? EXPORT_FILE_TYPE[EXPORT_TYPE.XLS]
        : EXPORT_FILE_TYPE[EXPORT_TYPE.PDF];

      downloadFile(blob, fileName, mimeType);
      successSnackbar(`${format.toUpperCase()} file downloaded successfully!`);
    } catch (error: any) {
      errorSnackbar(
        error?.data?.message ?? error?.message ?? `Failed to download ${format.toUpperCase()} file`
      );
    }
  };

  const downloadOptions = [
    {
      id: "excel",
      title: "Download Excel",
      handleClick: (closeMenu: () => void) => {
        handleDownload("excel", closeMenu);
      },
    },
    {
      id: "pdf",
      title: "Download PDF",
      handleClick: (closeMenu: () => void) => {
        handleDownload("pdf", closeMenu);
      },
    },
  ];

  return (
    <>
      <Stack direction="row" spacing={2}>
        <Stack spacing={0.5} alignItems="left" width="100%" px={0} py={1}>
          <Typography variant="xsBold" color="grayscale.800">
            Team Profiles
          </Typography>
          <Typography variant="textXsMedium" color="grayscale.500">
            Manage team details, structure, and collaboration settings.
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center" py={1} ml="auto">
          <DropdownButton
            dropdownName="Download"
            dropdownOptions={downloadOptions}
            btnVariant="outlined"
            sx={{
              backgroundColor: "common.white",
              color: "grayscale.900",
              "&:hover": {
                backgroundColor: "common.white",
              },
            }}
          />
          <Button
            variant="contained"
            size="large"
            sx={{
              width: "100px",
            }}
            onClick={() => router.push("/settings/add-user")}
          >
            <Typography variant="textXs" color="common.white" width="100%">
              Add User
            </Typography>
          </Button>
        </Stack>
      </Stack>
      <Box>
        <CommonCard>
          <HorizontalTabs
            tabsArray={TEAMS_PROFILE_TABS_ARRAY}
            index={0}
            iconPosition="end"
          >
            <AllUsersTab />
            <ActiveUsersTab />
            <InActiveUsersTab />
          </HorizontalTabs>
        </CommonCard>
      </Box>
    </>
  );
}

export default TeamsProfilesTab;
