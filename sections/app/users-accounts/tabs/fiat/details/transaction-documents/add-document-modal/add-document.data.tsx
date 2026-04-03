import * as Yup from "yup";

export const defaultFormValues = {
  document: null,
};

export const validationSchema = Yup?.object()?.shape({
  document: Yup?.mixed()
    ?.required("Document is required")
    ?.test(
      "is-file",
      "Document is required",
      (value) => value !== null && value !== undefined,
    ) as any,
});
