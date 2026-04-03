import React from "react";
import { Avatar, Box } from "@mui/material";
import { Button, CustomTypography } from "@root/components";

interface ProfileImageSectionProps {
  imageUrl?: string;
  onChange: (file: File) => void;
  inputId: string;
  isLoading?: boolean;
}

export const ProfileImageSection: React.FC<ProfileImageSectionProps> = ({
  imageUrl,
  onChange,
  inputId,
  isLoading = false,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        p: 1,
        borderRadius: "12px",
        width: "fit-content",
      }}
    >
      <Avatar
        src={imageUrl || ""}
        sx={{ width: 80, height: 80, bgcolor: "#f0f0f0" }}
      />
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <CustomTypography variant="body1" customStyles={{ fontWeight: 600 }}>
          Upload Image
        </CustomTypography>
        <CustomTypography
          variant="body2"
          customStyles={{ fontSize: "12px", color: "text.secondary" }}
        >
          Min 400×400px, PNG or JPEG
        </CustomTypography>

        <input
          type="file"
          accept="image/png, image/jpeg"
          id={inputId}
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onChange(file);
            }
          }}
          disabled={isLoading}
        />
        <Button
          variant="outlined"
          size="small"
          onClick={() => document.getElementById(inputId)?.click()}
          disabled={isLoading}
        >
          {isLoading ? "Uploading..." : "Upload"}
        </Button>
      </Box>
    </Box>
  );
};
