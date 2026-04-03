import { validationSchema } from "@root/utils/libs/fields-validation-schema";
import type {
  AddCryptoBeneficiaryFormValues,
  CryptoSelectOption,
} from "./add-crypto-beneficiary.interface";

export const COIN_OPTIONS: CryptoSelectOption[] = [
  { _id: "1", label: "USDT" },
  { _id: "2", label: "USDC" },
];

export const NETWORK_OPTIONS: CryptoSelectOption[] = [
  { _id: "1", label: "TRC20" },
  { _id: "2", label: "ERC20" },
];

export const DEFAULT_ADD_CRYPTO_BENEFICIARY_VALUES: AddCryptoBeneficiaryFormValues = {
  firstName: "",
  lastName: "",
  coin: null,
  network: null,
  walletAddress: "",
  attachment: null,
};

export const getAddCryptoBeneficiaryValidationSchema = () =>
  validationSchema.objectShape({
    firstName: validationSchema
      .schema()
      .string()
      .label("First Name")
      .required("First name is required")
      .min(2, "First name must be at least 2 characters")
      .build(),
    lastName: validationSchema
      .schema()
      .string()
      .label("Last Name")
      .required("Last name is required")
      .min(2, "Last name must be at least 2 characters")
      .build(),
    coin: validationSchema
      .schema()
      .mixed()
      .label("Coin")
      .required("Coin is required")
      .build(),
    network: validationSchema
      .schema()
      .mixed()
      .label("Network")
      .required("Network is required")
      .build(),
    walletAddress: validationSchema
      .schema()
      .string()
      .label("Wallet Address")
      .required("Wallet address is required")
      .min(10, "Wallet address must be at least 10 characters")
      .build(),
    attachment: validationSchema
      .schema()
      .mixed()
      .label("Attachment")
      .nullable()
      .notRequired()
      .build(),
  });

