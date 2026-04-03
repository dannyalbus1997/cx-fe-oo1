"use client";

import toast from "react-hot-toast";

export const successSnackbar = (message: string) => {
  toast.success(message);
};

export const errorSnackbar = (message: string) => {
  toast.error(message);
};

export const warningSnackbar = (message: string) => {
  toast.custom(message);
};
