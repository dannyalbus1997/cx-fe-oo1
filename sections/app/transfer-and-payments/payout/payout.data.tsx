import dayjs from "dayjs";
import { validationSchema } from "@root/utils/libs/fields-validation-schema";
import type { PaymentFrequency, PayoutFormValues } from "./payout.interface";

export const DEFAULT_PAYOUT_FORM_VALUES: PayoutFormValues = {
  currency: "GBP",
  fromAccount: null,
  beneficiaryAccount: null,
  amount: "",
  transferMethod: null,
  purpose: null,
  reference: "",
  recurringPayment: false,
  name: "",
  paymentFrequency: "Daily",
  startDate: null,
  endDate: null,
  startMonth: null,
  endMonth: null,
  transferTime: null,
  transactionDate: null,
  transferDays: [],
  serviceProvider: null,
};
export const TRANSFER_METHOD_OPTIONS = [
  { _id: "SEPA", label: "SEPA" },
  { _id: "SWIFT", label: "SWIFT" },
  { _id: "CHAPS", label: "CHAPS" },
  { _id: "FASTER_PAYMENTS", label: "FASTER_PAYMENTS" },
];
export const PURPOSE_OPTIONS = [
  { _id: "1", label: "Payment" },
  { _id: "2", label: "Transfer" },
  { _id: "3", label: "Refund" },
  { _id: "4", label: "Other" },
];
export const DAY_OPTIONS = [
  { _id: "1", label: "Monday" },
  { _id: "2", label: "Tuesday" },
  { _id: "3", label: "Wednesday" },
  { _id: "4", label: "Thursday" },
  { _id: "5", label: "Friday" },
  { _id: "6", label: "Saturday" },
  { _id: "7", label: "Sunday" },
];

export const getPayoutValidationSchema = () => {
  return validationSchema.objectShape({
    fromAccount: validationSchema
      .schema()
      .mixed()
      .label("Account")
      .nullable()
      .required("Please select an account")
      .build(),

    beneficiaryAccount: validationSchema
      .schema()
      .mixed()
      .label("Beneficiary Account")
      .nullable()
      .required("Please select a beneficiary account")
      .build(),

    amount: validationSchema
      .schema()
      .string()
      .label("Amount")
      .required("Amount is required")
      .test("is-valid-amount", "Please enter a valid amount", (value: any) => {
        if (!value || typeof value !== "string" || value.trim() === "") return false;
        const numValue = parseFloat(value.replace(/[£€$,]/g, ""));
        return !isNaN(numValue) && numValue > 0;
      })
      .build(),

    transferMethod: validationSchema
      .schema()
      .mixed()
      .label("Transfer Method")
      .required("Transfer method is required")
      .build(),

    purpose: validationSchema
      .schema()
      .mixed()
      .label("Purpose")
      .required("Purpose is required")
      .build(),

    reference: validationSchema
      .schema()
      .string()
      .label("Reference")
      .required("Reference is required")
      .build(),

    recurringPayment: validationSchema
      .schema()
      .boolean()
      .default(false)
      .build(),

    name: validationSchema
      .schema()
      .string()
      .label("Schedule Name")
      .when("recurringPayment", {
        is: true,
        then: (schema: any) => schema.required("Schedule name is required"),
        otherwise: (schema: any) => schema.notRequired(),
      })
      .build(),

    paymentFrequency: validationSchema
      .schema()
      .string()
      .label("Payment Frequency")
      .oneOf(["Daily", "Weekly", "Monthly"], "Invalid payment frequency")
      .default("Daily")
      .build(),

    startDate: validationSchema
      .schema()
      .date()
      .label("Start Date")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && (paymentFrequency === "Daily" || paymentFrequency === "Weekly"),
        then: (schema: any) => schema.required("Start date is required"),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    endDate: validationSchema
      .schema()
      .date()
      .label("End Date")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && (paymentFrequency === "Daily" || paymentFrequency === "Weekly"),
        then: (schema: any) => schema.required("End date is required"),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    transferTime: validationSchema
      .schema()
      .date()
      .label("Time")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && (paymentFrequency === "Daily" || paymentFrequency === "Weekly" || paymentFrequency === "Monthly"),
        then: (schema: any) => schema.required("Time is required"),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    transferDays: validationSchema
      .schema()
      .mixed()
      .label("Selected Days")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && paymentFrequency === "Weekly",
        then: (schema: any) =>
          schema
            .required("Please select days")
            .test(
              "is-array-with-items",
              "Please select at least one day",
              (value: any) => {
                return Array.isArray(value) && value.length > 0;
              }
            ),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    startMonth: validationSchema
      .schema()
      .date()
      .label("Start Month")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && paymentFrequency === "Monthly",
        then: (schema: any) => schema.required("Start month is required"),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    endMonth: validationSchema
      .schema()
      .date()
      .label("End Month")
      .nullable()
      .when(["recurringPayment", "paymentFrequency"], {
        is: (recurringPayment: boolean, paymentFrequency: PaymentFrequency) =>
          recurringPayment && paymentFrequency === "Monthly",
        then: (schema: any) => schema.required("End month is required"),
        otherwise: (schema: any) => schema.nullable().notRequired(),
      })
      .build(),

    transactionDate: validationSchema
      .schema()
      .date()
      .label("Transaction Date")
      .nullable()
      .when(
        ["recurringPayment", "paymentFrequency", "startMonth", "endMonth"],
        {
          is: (
            recurringPayment: boolean,
            paymentFrequency: PaymentFrequency,
            startMonth: Date,
            endMonth: Date
          ) =>
            recurringPayment &&
            paymentFrequency === "Monthly" &&
            !!startMonth &&
            !!endMonth,

          then: (schema: any) =>
            schema
              .required("Transaction date is required")
              .test(
                "is-within-selected-month-range",
                "Transaction date must be within the selected start and end months",
                function (this: any, value: Date) {
                  if (!value) return false;

                  const { startMonth, endMonth } = this.parent as PayoutFormValues;

                  const min = dayjs(startMonth).startOf("month");
                  const max = dayjs(endMonth).endOf("month");

                  return dayjs(value).isBetween(min, max, "day", "[]");
                }
              ),

          otherwise: (schema: any) => schema.nullable().notRequired(),
        }
      )
      .build(),
  });
};

