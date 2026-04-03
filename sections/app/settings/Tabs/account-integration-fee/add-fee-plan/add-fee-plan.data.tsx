import * as Yup from "yup";

export const validationSchema = Yup?.object()?.shape({
  feePlanName: Yup?.string()?.required("Profile Name is required")?.trim(),
});

export const defaultValues = {
  feePlanName: "",
};

export const portalOptions = [
  { _id: "1", label: "super Admin" },
  { _id: "2", label: "Company Owner" },
];
