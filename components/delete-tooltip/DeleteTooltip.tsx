"use client";
import React, { ReactNode } from "react";
import {
  Box,
  Typography,
  IconButton,
  Button,
  Checkbox,
  useTheme,
} from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import { CheckboxIcon } from "../icons";

interface DeleteTooltipProps {
  title?: string;
  selectedRowsCount: number;
  onClearSelection: () => void;
  buttonOneLabel?: string;
  buttonTwoLabel?: string;
  buttonThreeLabel?: string;
  tooltipBackgroundColor?: string;
  buttonColor?: string;
  buttonBackgroundColor?: string;
  iconColor?: string;
  buttonOneClick?: () => void;
  buttonTwoClick?: () => void;
  buttonThreeClick?: () => void;
  buttonOneStartIcon?: ReactNode;
  buttonTwoStartIcon?: ReactNode;
  buttonThreeStartIcon?: ReactNode;
  buttonOneLoading?: boolean;
  buttonTwoLoading?: boolean;
  buttonThreeLoading?: boolean;
}

const DeleteTooltip: React.FC<DeleteTooltipProps> = ({
  title = "",
  selectedRowsCount,
  onClearSelection,
  buttonOneLabel = "",
  buttonTwoLabel = "",
  buttonThreeLabel = "",
  buttonOneClick = () => {},
  buttonTwoClick = () => {},
  buttonThreeClick = () => {},
  tooltipBackgroundColor = "primary.main",
  buttonColor = "primary.main",
  buttonBackgroundColor = "white",
  iconColor = "white",
  buttonOneStartIcon,
  buttonTwoStartIcon,
  buttonThreeStartIcon,
  buttonOneLoading = false,
  buttonTwoLoading = false,
  buttonThreeLoading = false,
}) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: tooltipBackgroundColor,
        padding: "1rem",
        marginBottom: "2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: "8px",
        flexWrap: "wrap",
        gap: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Checkbox
          disabled
          icon={
            <CheckboxIcon
              fill={theme.palette.common.white}
              stroke={theme.palette.primary.main}
            />
          }
        />
        <Typography variant="h6" fontWeight="600" color="common.white">
          {selectedRowsCount} {title}
        </Typography>
      </Box>
      <Box display="flex" gap="1rem" flexWrap="wrap">
        {buttonOneLabel && (
          <Button
            variant="outlined"
            size="medium"
            sx={{
              color: buttonColor,
              backgroundColor: buttonBackgroundColor,
              textTransform: "capitalize",
            }}
            onClick={buttonOneClick}
            startIcon={buttonOneStartIcon}
            loading={buttonOneLoading}
          >
            {buttonOneLabel}
          </Button>
        )}
        {buttonTwoLabel && (
          <Button
            variant="outlined"
            size="medium"
            sx={{
              color: buttonColor,
              backgroundColor: buttonBackgroundColor,
              textTransform: "capitalize",
            }}
            onClick={buttonTwoClick}
            startIcon={buttonTwoStartIcon}
            loading={buttonTwoLoading}
          >
            {buttonTwoLabel}
          </Button>
        )}
        {buttonThreeLabel && (
          <Button
            variant="outlined"
            size="medium"
            sx={{
              color: buttonColor,
              backgroundColor: buttonBackgroundColor,
              textTransform: "capitalize",
            }}
            onClick={buttonThreeClick}
            startIcon={buttonThreeStartIcon}
            loading={buttonThreeLoading}
          >
            {buttonThreeLabel}
          </Button>
        )}
        <IconButton onClick={onClearSelection} sx={{ color: iconColor }}>
          <CancelIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default DeleteTooltip;
