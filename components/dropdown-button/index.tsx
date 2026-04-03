"use client";

import React from "react";
import {
  Button,
  Menu,
  MenuItem,
  Typography,
  ListItemIcon,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useDropdownButton } from "./useDropdownButton";
import {
  DropdownButtonPropsI,
  DropdownOptionI,
} from "./dropdown-button.interface";

export const DropdownButton: React.FC<DropdownButtonPropsI> = (props) => {
  const {
    dropdownOptions,
    disabled,
    dropdownName = "Actions",
    hasEndIcon = true,
    btnVariant = "outlined",
    Variant = Button,
    menuSxProps,
    color = "primary",
    startIcon,
    endIcon,
    onMenuItemClick,
    ...buttonProps
  } = props;

  const { anchorEl, open, handleClick, handleClose, handleMenuItemClick } =
    useDropdownButton(props);

  const propsSpread =
    Variant === Button
      ? {
          startIcon: startIcon || undefined,
          endIcon: endIcon || (hasEndIcon ? <ArrowDropDownIcon /> : undefined),
          ...buttonProps,
        }
      : {
          ...buttonProps,
        };

  return (
    <>
      <Variant
        variant={btnVariant}
        id="demo-positioned-button"
        aria-controls={open ? "demo-positioned-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        color={color}
        disabled={disabled}
        {...propsSpread}
      >
        {dropdownName}
      </Variant>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={{
          padding: 2,
          "& .MuiPaper-root": {
            borderRadius: 2,
          },
          ...menuSxProps,
        }}
      >
        {dropdownOptions?.map((option: DropdownOptionI) => (
          <MenuItem
            key={option?._id ?? option?.id}
            data-id={option?._id ?? option?.id}
            disabled={option?.disabled}
            onClick={handleMenuItemClick}
            sx={option?.titleSx}
          >
            {option?.icon && (
              <ListItemIcon sx={{ color: "primary.main" }}>
                {option?.icon}
              </ListItemIcon>
            )}
            <Typography variant={"body2"} color={"primary"} component={"div"}>
              {option?.title}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
