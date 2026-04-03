import * as yup from "yup";

export const CURRENCY_OPTIONS = [
  { _id: "1", label: "EUR" },
  { _id: "2", label: "GBP" },
];

export const COUNTRY_OPTIONS_FROM_API = [
  {
    alpha2: "FR",
    alpha3: "FRA",
    name: "France"
  },
  {
    alpha2: "MC",
    alpha3: "MCO",
    name: "Monaco"
  },
  {
    alpha2: "CY",
    alpha3: "CYP",
    name: "Cyprus"
  },
  {
    alpha2: "SK",
    alpha3: "SVK",
    name: "Slovakia"
  },
  {
    alpha2: "SI",
    alpha3: "SVN",
    name: "Slovenia"
  },
  {
    alpha2: "GR",
    alpha3: "GRC",
    name: "Greece"
  },
  {
    alpha2: "LT",
    alpha3: "LTU",
    name: "Lithuania"
  },
  {
    alpha2: "BG",
    alpha3: "BGR",
    name: "Bulgaria"
  },
  {
    alpha2: "EE",
    alpha3: "EST",
    name: "Estonia"
  },
];



export const validationSchema = yup.object().shape({
  currencyCode: yup
    .object()
    .nullable()
    .required("Currency is required")
    .typeError("Currency is required"),
  country: yup
    .object()
    .nullable()
    .when("currencyCode", {
      is: (currencyCode: any) => currencyCode?.code === "EUR",
      then: (schema) => schema.required("Country is required"),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  notes: yup
    .string()
     .max(2000, "Notes must be shorter than or equal to 2000 characters"),
});

export const defaultValues = {
  currencyCode: null as any,
  country: null as any,
  notes: "",
};

