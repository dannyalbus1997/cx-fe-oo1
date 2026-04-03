import { ButtonProps, TypographyProps } from "@mui/material";
import type React from "react";

export interface ModalProps {
  maxWidth?: "xl" | "lg" | "md" | "sm" | "xs";
  isLoading?: boolean | any;
  open?: boolean;
  onClose?: () => void;
  headerIcon?: React.ReactNode;
  title?: React.ReactNode;
  message?: React.ReactNode;
  acceptText?: string;
  acceptButtonProps?: ButtonProps;
  onAccept?: () => void;
  customAcceptComponent?: React.ReactNode;
  rejectText?: string;
  onReject?: () => void;
  hideFooter?: boolean;
  children?: React.ReactNode;
  titleProps?: TypographyProps;
  hideAcceptBtn?: boolean;
  hideCancelBtn?: boolean;
  closeIconChange?: boolean;
  buttonIcon?: React.ReactNode;
  disableCancelButton?: boolean;
  header?: boolean;
  size?: "small" | "medium" | "large";
  acceptButtonDisabled?: boolean;
  cancelBtnDisabled?: boolean;
  dialogAction?: React.ReactNode | any;
  isSubmitButton?: boolean;
  paperSx?: object;
}
