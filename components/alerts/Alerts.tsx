import React from "react";
import type { ButtonProps, TypographyProps } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { DeleteIcon, InfoIcon, InformationIcon } from "../icons";
import ReportIcon from "@mui/icons-material/Report";
import { styles } from "./Alerts.style";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
  useTheme,
} from "@mui/material";
import { Button } from "../buttons";
import { pxToRem } from "@root/utils";

interface AlertsProps {
  maxWidth?: "xl" | "lg" | "md" | "sm" | "xs";
  isLoading?: boolean;
  open?: boolean;
  type?: React.ReactNode;
  onClose?: () => void;
  title?: string;
  message?: string | React.ReactNode;
  acceptButtonProps?: ButtonProps;
  onAccept?: () => void;
  customAcceptComponent?: React.ReactNode;
  rejectText?: string;
  acceptText?: string;
  onReject?: () => void;
  children?: React.ReactNode;
  titleProps?: TypographyProps;
  hideCancelBtn?: boolean;
  SubmitBtn?: boolean;
  loadingIndicator?: string;
  subTitle?: string;
  buttonSize?: "small" | "medium" | "large";
  customIcon?: React.ReactNode;
  disabledCancelBtn?: boolean;
}

const Alerts: React.FC<AlertsProps> = (props: AlertsProps) => {
  const theme = useTheme();
  const {
    maxWidth = "sm",
    open = false,
    isLoading = false,
    onClose = () => {
      ("");
    },
    type = "delete",
    subTitle,
    title = "Alert",
    message = "Deleting will stop people from reporting issues via your printed or digital issue QR codes. If you decide to create a new issue QR code after deletion, you'll need to print and share it again.",
    onAccept = () => {
      ("");
    },
    acceptButtonProps,
    rejectText = "Cancel",
    acceptText = "Yes, sure!",
    onReject,
    SubmitBtn = false,
    children,
    titleProps,
    hideCancelBtn = false,
    loadingIndicator,
    buttonSize = "medium",
    customIcon,
    disabledCancelBtn = isLoading,
  } = props;

  const { sx: acceptButtonSx, color, variant, ...restAcceptButtonProps } = acceptButtonProps || {};
  
  const buttonSizeStyles = styles.buttonSizeStyles[buttonSize] || {};
  const acceptButtonColor = color ?? "primary";
  const acceptButtonVariant = variant ?? "contained";

  return (
    <Dialog
      maxWidth={maxWidth}
      fullWidth
      open={open}
      sx={{ "& .MuiPaper-root": { height: "auto", minHeight: "auto" } }}
      onClose={onClose}
      PaperProps={{ sx: styles.dialogPaperStyle }}
    >
      <Box p={1}>
        <Box mb="24px">
          <Box
            flexDirection="column"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Box sx={styles.head}>
              {type === "delete" && <DeleteIcon />}
              {type === "info" && <InfoIcon />}
              {type === "information" && (
                <InformationIcon width="48px" height="48px" />
              )}

              {type === "success" && (
                <CheckCircleIcon
                  sx={{ fontSize: 48, color: theme.palette.success.main }}
                />
              )}
              {type === "error" && (
                <ReportIcon
                  sx={{ fontSize: 48, color: theme.palette.error.main }}
                />
              )}
              {type === "custom" && (customIcon ? customIcon : null)}
              {title && (
                <Typography sx={styles.title} {...titleProps}>
                  {title}
                </Typography>
              )}
            </Box>
            <Box my={3} mx={2}>
              {subTitle && (
                <Typography sx={styles.subTitle}>{subTitle}</Typography>
              )}
              {message && (
                <Typography component={"div"} sx={styles.message}>
                  {message}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
        <DialogContent sx={{ p: 0 }}>{children}</DialogContent>
        <DialogActions sx={{ ...styles.footer, mt: pxToRem(2), gap: pxToRem(10) }}>
          {!hideCancelBtn && (
            <Button
              size={buttonSize}
              fullWidth
              variant="outlined"
              sx={styles.cancelBtn}
              onClick={onReject || onClose}
              disabled={disabledCancelBtn}
            >
              {rejectText}
            </Button>
          )}

          {!SubmitBtn && (
            <Button
              size={buttonSize}
              loading={isLoading}
              variant={acceptButtonVariant}
              fullWidth
              onClick={onAccept}
              disabled={restAcceptButtonProps.disabled}
              sx={{
                margin: pxToRem(0),
                textTransform: "unset",
                width: { sm: "50%", xs: "100%" },
                ...(acceptButtonColor === "error" && {
                  backgroundColor: "error.dark",
                }),
                ...buttonSizeStyles,
                ...(acceptButtonSx ? (Array.isArray(acceptButtonSx) ? acceptButtonSx : acceptButtonSx) : {}),
              }}
              loadingIndicator={loadingIndicator}
              color={acceptButtonColor}
              {...restAcceptButtonProps}
            >
              {acceptText}
            </Button>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  );
};
export default Alerts;
