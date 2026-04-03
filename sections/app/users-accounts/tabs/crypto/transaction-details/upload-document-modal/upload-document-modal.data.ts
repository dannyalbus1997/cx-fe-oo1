import * as Yup from "yup";

export const MAX_FILE_SIZE_MB = 3;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
export const ACCEPTED_LABEL = "JPG, PNG and PDF";

export const defaultFormValues = {
  document: null,
};

export const validationSchema = Yup.object().shape({
  document: Yup.mixed()
    .required("Document is required")
    .test("is-file", "Document is required", (value) => value != null)
    .test(
      "file-size",
      `Max size: ${MAX_FILE_SIZE_MB}MB`,
      (value) => !value || (value instanceof File && value.size <= MAX_FILE_SIZE_BYTES)
    )
    .test(
      "file-type",
      `Supported: ${ACCEPTED_LABEL}`,
      (value) =>
        !value ||
        (value instanceof File && ACCEPTED_TYPES.some((t) => value.type === t))
    ) as Yup.MixedSchema<File | null>,
});
