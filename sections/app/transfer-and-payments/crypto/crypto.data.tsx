import { validationSchema } from "@root/utils/libs/fields-validation-schema";
import type { CryptoFormValues } from "./crypto.interface";

export const DEFAULT_CRYPTO_FORM_VALUES: CryptoFormValues = {
    fromWallet: null,
    beneficiaryWallet: null,
    amount: "",
    description: "",
};

export const getCryptoValidationSchema = () => {
    return validationSchema.objectShape({
        fromWallet: validationSchema
            .schema()
            .mixed()
            .label("Wallet")
            .nullable()
            .required("Please select a wallet")
            .build(),

        beneficiaryWallet: validationSchema
            .schema()
            .mixed()
            .label("Beneficiary Wallet")
            .nullable()
            .required("Please select a beneficiary wallet")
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

        description: validationSchema
            .schema()
            .string()
            .label("Description")
            .required("Description is required")
            .build(),
    });
};


