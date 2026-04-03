import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  feeProfileName: Yup.string()
    .required("Profile Name is required")
    .trim(),
  description: Yup.string()
    .required("Description is required")
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),
});

export const defaultValues = {
  feeProfileName: "",
  description: "",
};

export const CRYPTO_TOKENS = [
  { id: "ERC20-USDT", label: "ERC20-USDT", network: "ERC20" },
  { id: "ERC20-USDC", label: "ERC20-USDC", network: "ERC20" },
  { id: "TRC20-USDT", label: "TRC20-USDT", network: "TRC20" },
  { id: "TRC20-USDC", label: "TRC20-USDC", network: "TRC20" },
] as const;
