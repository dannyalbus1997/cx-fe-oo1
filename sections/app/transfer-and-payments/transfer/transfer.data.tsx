import { validationSchema } from "@root/utils/libs/fields-validation-schema";
import type { TransferFormValues } from "./transfer.interface";

export const DEFAULT_TRANSFER_FORM_VALUES: TransferFormValues = {
  currency: "GBP",
  fromAccount: null,
  receiverAccount: null,
  amount: "",
  reference: "",
};

export const getTransferValidationSchema = () => {
  return validationSchema.objectShape({
    fromAccount: validationSchema
      .schema()
      .mixed()
      .label("Account")
      .nullable()
      .required("Please select an account")
      .build(),

    receiverAccount: validationSchema
      .schema()
      .mixed()
      .label("Receiver Account")
      .nullable()
      .required("Please select a receiver account")
      .build(),

    amount: validationSchema
      .schema()
      .string()
      .label("Amount")
      .required("Amount is required")
      .test("is-valid-amount", "Please enter a valid amount", (value: any) => {
        if (!value || typeof value !== "string" || value.trim() === "")
          return false;
        const numValue = parseFloat(value.replace(/[£€$,]/g, ""));
        return !isNaN(numValue) && numValue > 0;
      })
      .build(),

    reference: validationSchema
      .schema()
      .string()
      .label("Reference")
      .required("Reference is required")
      .build(),
  });
};


