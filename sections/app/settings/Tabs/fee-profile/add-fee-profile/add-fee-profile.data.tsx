import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  feeProfileName: Yup.string().required("Profile Name is required").trim(),
  description: Yup.string()
    .required("Description is required")
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),
  serviceProviderId: Yup.mixed()
    .nullable()
    .test("required", "Service Provider is required", (value) => value != null && value !== ""),
});

export const defaultValues = {
  feeProfileName: "",
  description: "",
  serviceProviderId: null,
};

export const portalOptions = [
  { _id: "1", label: "super Admin" },
  { _id: "2", label: "Company Owner" },
];
