"use client";

import { Menu, MenuItem } from "@mui/material";

interface BeneficiaryMenuProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onView: () => void;
  onDelete: () => void;
  onMakePayment: () => void;
  showDelete?: boolean;
}

const BeneficiaryMenu = ({
  anchorEl,
  onClose,
  onView,
  onDelete,
  onMakePayment,
  showDelete = true,
}: BeneficiaryMenuProps) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      PaperProps={{
        sx: {
          borderRadius: "8px",
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
          minWidth: "120px",
          mt: 0.5,
        },
      }}
    >
      <MenuItem
        onClick={onView}
        sx={{
          fontSize: "14px",
          color: "grayscale.900",
          py: 1.5,
          "&:hover": {
            bgcolor: "grayscale.50",
          },
        }}
      >
        View
      </MenuItem>
      {showDelete && (
      <MenuItem
        onClick={onDelete}
        sx={{
          fontSize: "14px",
          color: "grayscale.900",
          py: 1.5,
          "&:hover": {
            bgcolor: "grayscale.50",
          },
        }}
      >
        Delete
      </MenuItem>
      )}
      <MenuItem
        onClick={() => {
          onClose();
          onMakePayment();
        }}
        sx={{
          fontSize: "14px",
          color: "grayscale.900",
          py: 1.5,
          "&:hover": {
            bgcolor: "grayscale.50",
          },
        }}
      >
        Make payment
      </MenuItem>
    </Menu>
  );
};

export default BeneficiaryMenu;

