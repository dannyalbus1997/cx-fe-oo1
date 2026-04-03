"use client";
import { enqueueSnackbar } from "notistack";
import { getFirstItemFromArray } from "../helper";
import {
  API_MESSAGES,
  DEFAULT_SNACKBAR_MESSAGES,
  NOTISTACK_VARIANTS,
} from "../constants";

type SnackbarVariant = keyof typeof NOTISTACK_VARIANTS;

export const showSnackbar = (
  message: string | string[],
  variant: SnackbarVariant,
) => {
  const showMessage = getFirstItemFromArray(message);
  const snackbarMessage =
    showMessage ||
    DEFAULT_SNACKBAR_MESSAGES?.[
      variant as keyof typeof DEFAULT_SNACKBAR_MESSAGES
    ];
  enqueueSnackbar(snackbarMessage, { variant: NOTISTACK_VARIANTS[variant] });
};

export const successSnackbar = (message = API_MESSAGES.SUCCESS) => {
  showSnackbar(message, "SUCCESS");
};

export const errorSnackbar = (message = API_MESSAGES.SOMETHING_WENT_WRONG) => {
  showSnackbar(message, "ERROR");
};

export const warningSnackbar = (message = API_MESSAGES.WARNING) => {
  showSnackbar(message, "WARNING");
};

export const infoSnackbar = (message = API_MESSAGES.INFORMATION) => {
  showSnackbar(message, "INFO");
};
