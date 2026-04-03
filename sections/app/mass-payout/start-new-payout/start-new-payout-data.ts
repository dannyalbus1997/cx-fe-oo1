import * as yup from "yup";

export const steps = [
  "Account Details",
  "Add Beneficiaries",
  "Payment Details",
  "Payment Schedule",
  "Review & Submit",
];

export const stepNumber = [
  'Step1',
  'Step2',
  'Step3',
  'Step4',
  'Step5',
];

export const formSchema = yup?.object()?.shape({
  payoutTitle: yup?.string()?.required("Payout title is required"),
  accountCurrency: yup?.string()?.required("Account currency is required"),
  sourceAccount: yup?.string()?.required("Source account is required"),
  transferMethod: yup?.mixed()
    ?.test("is-string-or-object", "Transfer method is required", (value) => {
      if (!value) return false;
      return typeof value === "string" || (typeof value === "object" && value !== null);
    })?.transform((value, originalValue) => {
      if (typeof originalValue === "object" && originalValue !== null) {
        return originalValue._id || "";
      }
      return value;
    })?.required("Transfer method is required"),
  addBeneficiaries: yup?.string(),
  uploadedFile: yup?.mixed()?.nullable(),
  selectedBeneficiaries: yup?.array()?.of(yup?.string()),
  selectedBeneficiariesDetails: yup?.array()?.of(
    yup?.object()?.shape({
      id: yup?.string(),
      name: yup?.string(),
      accountNumber: yup?.string(),
      location: yup?.string(),
      bankName: yup?.string(),
    })
  )?.optional(),
  addBeneficiariesManualStep: yup?.string()?.oneOf(["select", "batch"]),
  massPayoutId: yup?.string()?.optional(),
  beneficiaryAmounts: yup?.object()?.optional(),
  paymentType: yup?.string()?.oneOf(["instantly", "scheduled", "later"])?.default("instantly"),
  scheduledDate: yup?.string()?.when("paymentType", {
    is: "scheduled",
    then: (schema) => schema.required("Scheduled date is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  paymentFrequency: yup?.string()?.optional(),
  startDate: yup?.mixed()?.nullable(),
  endDate: yup?.mixed()?.nullable(),
  paymentTime: yup?.mixed()?.optional(),
  day: yup?.mixed()?.nullable(),
  dayOfMonth: yup?.number()?.nullable(),
});

export const formDefaultValues = {
  payoutTitle: "",
  accountCurrency: "",
  sourceAccount: "",
  transferMethod: "",
  addBeneficiaries: "",
  uploadedFile: null,
  selectedBeneficiaries: [] as string[],
  selectedBeneficiariesDetails: [] as { id: string; name: string; accountNumber: string; location: string; bankName: string }[],
  addBeneficiariesManualStep: "select" as "select" | "batch",
  paymentType: "instantly" as const,
  scheduledDate: "",
  paymentDetailsCanContinue: true,
  massPayoutId: "",
  beneficiaryAmounts: {} as Record<string, string>,
  paymentFrequency: "daily",
  startDate: null as string | null,
  endDate: null as string | null,
  paymentTime: "",
  day: null as string | { _id: string; label: string } | null,
  dayOfMonth: null as number | null,
};