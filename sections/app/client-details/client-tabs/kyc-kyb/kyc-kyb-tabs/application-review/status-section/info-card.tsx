"use client";

import React from "react";
import { Box, IconButton, Card, Tooltip, Typography } from "@mui/material";
import {
  ChipStatus,
  EditNewIcon,
  FileIcon,
} from "@root/components";
import InfoOutlineIcon from "@mui/icons-material/InfoOutlined";
import ThreeDotsIcon from "@root/components/icons/ThreeDotsIcon";
interface InfoCardProps {
  title: string;
  value: string;
  chipColor?: "default" | "success" | "warning" | "error" | "info" | "inherit";
  showChip?: boolean;
  showLinkIcon?: boolean;
  showEditIcon?: boolean;
  showThreeDots?: boolean;
  onEdit?: () => void;
  onThreeDots?: (event: React.MouseEvent<HTMLElement>) => void;
  backgroundColor?: string;
  textColor?: string;
  showInfoIcon?: boolean;
}

const InfoCard: React.FC<InfoCardProps> = ({
  title,
  value,
  chipColor = "default",
  showChip = true,
  showLinkIcon = false,
  showEditIcon = true,
  showThreeDots = false,
  onEdit,
  onThreeDots,
  backgroundColor,
  textColor,
  showInfoIcon = false,
}) => {
  return (
    <Card
      sx={{
        p: 2.4,
        borderRadius: "18px",
        bgcolor: "common.white",
        boxShadow: "none !important",
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        borderColor: "grayscale.200",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 0.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography variant="textMd" color="primary.900">
            {title}
          </Typography>
          {showInfoIcon && (
            <Tooltip title={"Risk Type status for this application. provided by Sumsub."} placement="top" arrow>
              <Box
                component="span"
                sx={{ display: "inline-flex", alignItems: "center", cursor: "pointer"}}
              >
                <InfoOutlineIcon
                  sx={{ width: 16, height: 16, color: "grayscale.500" }}
                />
              </Box>
            </Tooltip>
          )}
        </Box>
        {showLinkIcon && (
          <IconButton
            size="small"
            onClick={onEdit}
            sx={{
              p: 0.5,
              "&:hover": {
                backgroundColor: "grayscale.50",
              },
            }}
          >
            <FileIcon width="16px" height="16px" iconColor="grayscale.500" />
          </IconButton>
        )}
        {showEditIcon && (
          <IconButton
            size="small"
            onClick={onEdit}
            sx={{
              p: 0.5,
              "&:hover": {
                backgroundColor: "grayscale.50",
              },
            }}
          >
            <EditNewIcon width="16px" height="16px" iconColor="grayscale.500" />
          </IconButton>
        )}
        {showThreeDots && (
          <IconButton
            size="small"
            onClick={(e) => onThreeDots?.(e)}
            sx={{
              p: 0.5,
              "&:hover": {
                backgroundColor: "grayscale.50",
              },
            }}
          >
            <ThreeDotsIcon
              width="16px"
              height="16px"
              iconColor="grayscale.500"
            />
          </IconButton>
        )}
      </Box>
      <Box sx={{ mt: "auto" }}>
        {showChip ? (
          <ChipStatus
            label={value}
            type={chipColor || "default"}
            size="small"
            shape="rounded"
            backgroundColor={backgroundColor}
            textColor={textColor}
            sx={{
              borderRadius: "4px",
              px: 0,
              py: 0.5,
              fontWeight: 600,
              fontSize: "14px",
            }}
          />
        ) : (
          <Typography
            variant="textSmMedium"
            color="gray.600"
            sx={{
              bgcolor: "gray.100",
              p: 0.5,
              borderRadius: "4px",
            }}
          >
            {value}
          </Typography>
        )}
      </Box>
    </Card>
  );
};

export default InfoCard;
