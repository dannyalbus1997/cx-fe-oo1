import * as Yup from "yup";

// Form data for Add Associated Party modal (step 1 + step 2)
export interface AddAssociatedPartyFormData {
  title: { _id: string; label: string } | null;
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
  email: string;
  phoneNumber: string;
  designation: Array<{ _id: string; label: string }>;
  shareSize: string;
  nationality: { _id: string; label: string; alpha2?: string; isoCode?: string } | null;
  addressLine1: string;
  addressLine2: string;
  country: { _id: string; label: string; alpha2?: string; isoCode?: string } | null;
  city: string;
  postCode: string;
  occupationCategory: string;
  occupationSubcategory: string;
  occupationTitle: string;
}

/** API payload – /associate-party POST body */
export interface AddAssociatedPartyPayload {
  title: string;
  firstName: string;
  lastName: string;
  dob: string;
  email: string;
  phone: string;
  types: string[];
  shareSize: string;
  nationality: string;
  addressLine1: string;
  addressLine2: string;
  country: string;
  city: string;
  postCode: string;
  occupationCategory: string;
  occupationSubcategory: string;
  occupationTitle: string;
  applicantId: string;
  street: string;
  subStreet: string;
  town: string;
  postcode: string;
}

const PHONE_MAX = 50;

function pickLabel(
  o: { _id: string; label: string } | null | undefined
): string {
  return o?._id ?? "";
}

/** Form data → API payload. Uses companyId from URL (clientId). */
export function mapFormDataToPayload(
  data: any,
  applicantId: string
): any {
  const dob = data.dateOfBirth
    ? new Date(data.dateOfBirth).toISOString()
    : "";
  const phone = String(data.phoneNumber ?? "").slice(0, PHONE_MAX);

  const payload: any = {
    applicantId,
    title: pickLabel(data.title),
    firstName: data.firstName ?? "",
    lastName: data.lastName ?? "",
    dob,
    email: data.email ?? "",
    phone,
    types: Array.isArray(data.designation)
      ? data.designation.map((item: any) => item._id)
      : pickLabel(data.designation).split(",").filter(Boolean),
    shareSize:
      data.shareSize != null && String(data.shareSize).trim() !== ""
        ? parseInt(String(data.shareSize).replace(/%/g, "").trim(), 10)
        : 0,
    nationality:
      data?.nationality?.alpha3 ?? "",
    street: data.addressLine1 ?? "",
    subStreet: data.addressLine2 ?? "",
    country:
      data?.country?.alpha3 ?? "",
    town: data.city ?? "",
    postCode: data.postCode ?? "",
    occupationTitle: data.occupationTitle ?? "",
    occupationCategory: data.occupationCategory ?? "",
    occupationSubcategory: data.occupationSubcategory ?? "",
  };

  // Remove keys with empty-string values so they are not sent in the payload
  Object.keys(payload).forEach((key) => {
    if (payload[key] === "") {
      delete payload[key];
    }
  });

  return payload;
}

export const addAssociatedPartyValidationSchema = Yup.object().shape({
  title: Yup.object().nullable(),
  firstName: Yup.string()
    .trim()
    .required("First name is required"),
  lastName: Yup.string()
    .trim()
    .required("Last name is required"),
  dateOfBirth: Yup.date().required("Date of birth is required"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .email("Please enter a valid email"),
  phoneNumber: Yup.string()
    .max(PHONE_MAX)
    .required("Phone number is required"),
  designation: Yup.array()
    .of(
      Yup.object().shape({
        _id: Yup.string().required(),
        label: Yup.string().required(),
      })
    )
    .min(1, "Designation is required"),
  shareSize: Yup.string()
    .trim()
    .test(
      "shareSize-not-zero",
      "Share size must be greater than 0",
      (value) => {
        const normalized = String(value ?? "").replace(/%/g, "").trim();
        if (!normalized) return true;
        const num = Number(normalized);
        if (Number.isNaN(num)) return false;
        return num > 0;
      }
    ),
  nationality: Yup.object()
    .nullable()
    .required("Nationality is required"),
  addressLine1: Yup.string()
    .nullable()
    .required("Address Line 1 is required"),
  addressLine2: Yup.string().nullable(),
  country: Yup.object().nullable(),
  city: Yup.string().nullable(),
  postCode: Yup.string().nullable(),
  occupationCategory: Yup.string().nullable(),
  occupationSubcategory: Yup.string().nullable(),
  occupationTitle: Yup.string().nullable(),
}) as Yup.ObjectSchema<AddAssociatedPartyFormData>;

export const addAssociatedPartyDefaultValues: AddAssociatedPartyFormData = {
  title: null,
  firstName: "",
  lastName: "",
  dateOfBirth: null,
  email: "",
  phoneNumber: "",
  designation: [],
  shareSize: "",
  nationality: null,
  addressLine1: "",
  addressLine2: "",
  country: null,
  city: "",
  postCode: "",
  occupationCategory: "",
  occupationSubcategory: "",
  occupationTitle: "",
};

// Title: API accepts only "Mr" | "Mrs"
export const titleOptions = [
  { _id: "Mr", label: "Mr" },
  { _id: "Mrs", label: "Mrs" },
  { _id: "Ms", label: "Ms" },
];

// Designation: API enum – Director, Shareholder, Representative, UBO, UB
export const designationOptions = [
  { _id: "ubo", label: "UBO" },
  { _id: "director", label: "Director" },
  { _id: "shareholder", label: "Shareholder" },
  { _id: "representative", label: "Representative" },
];

// country/nationality dropdown options now handled via SingleSelectCountriesDropdown API and no longer statically required.
