"use client";

import React from "react";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Typography,
} from "@mui/material";
import { styles } from "./CustomModal.style";
import CloseIcon from "@mui/icons-material/Close";
import { ModalProps } from "./CustomModal.interface";
import { Button } from "../buttons";
import { pxToRem } from "@root/utils";

const CustomModal: React.FC<ModalProps> = (props: ModalProps) => {
  const {
    maxWidth = "sm",
    open = false,
    isLoading = false,
    onClose = () => {
      ("");
    },
    headerIcon = "",
    title = "Your modal title",
    message = "",
    acceptText = "Delete",
    onAccept = () => {
      ("");
    },
    acceptButtonProps = { color: "error" },
    customAcceptComponent = "",
    rejectText = "Cancel",
    onReject,
    hideFooter,
    children,
    titleProps,
    hideAcceptBtn = false,
    hideCancelBtn = false,
    closeIconChange = true,
    buttonIcon,
    header = true,
    size = "small",
    acceptButtonDisabled = false,
    cancelBtnDisabled = isLoading,
    dialogAction = undefined,
    isSubmitButton = false,
    paperSx,
  } = props;

  const buttonSizeStyles = styles.buttonSizeStyles[size] || {};
  const acceptButtonProp: any = isSubmitButton
    ? { color: "primary", type: "submit" }
    : acceptButtonProps;

  return (
    <Dialog
      maxWidth={maxWidth}
      fullWidth
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: { ...styles.dialogPaperStyle, ...paperSx },
        },
      }}
    >
      <DialogTitle sx={{ p: pxToRem(0) }}>
        {header && (
          <Box mb={pxToRem(5)}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={pxToRem(12)}
            >
              <Box sx={styles.head}>
                {headerIcon}
                {title && (
                  <Typography
                    variant="textLgMedium"
                    color={"grayscale.800"}
                    {...titleProps}
                  >
                    {title}
                  </Typography>
                )}
              </Box>
              {closeIconChange ? (
                <CloseIcon sx={styles.closeIcon} onClick={onClose} />
              ) : (
                buttonIcon
              )}
            </Box>
            {message && (
              <Typography variant="body2" mt={pxToRem(24)}>
                {message}
              </Typography>
            )}
            <Divider
              sx={{ borderColor: "grayscale.200", marginBottom: pxToRem(21) }}
            />
          </Box>
        )}
      </DialogTitle>
      <DialogContent sx={{ p: pxToRem(0) }}>{children}</DialogContent>
      {!hideFooter && (
        <DialogActions
          sx={{ mt: pxToRem(2), gap: pxToRem(10), justifyContent: "start" }}
        >
          {!hideCancelBtn && (
            <Button
              fullWidth
              variant="outlined"
              sx={styles.cancelBtn}
              size={size}
              onClick={onReject || onClose}
              disabled={cancelBtnDisabled}
            >
              {rejectText}
            </Button>
          )}
          {!!dialogAction && dialogAction}
          {!hideAcceptBtn &&
            (customAcceptComponent || (
              <Button
                loading={isLoading}
                variant="contained"
                fullWidth
                onClick={onAccept}
                disabled={acceptButtonDisabled}
                sx={{
                  margin: pxToRem(0),
                  textTransform: "unset",
                  width: { sm: "50%", xs: "100%" },
                  ...(acceptButtonProp.color === "error" && {
                    backgroundColor: "error.dark",
                  }),
                  ...buttonSizeStyles,
                }}
                color={acceptButtonProp.color ?? "error"}
                {...acceptButtonProp}
              >
                {acceptText}
              </Button>
            ))}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default CustomModal;
