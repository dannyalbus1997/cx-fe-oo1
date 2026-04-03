import { isoDateString } from "./date-time";
import { CUSTOM_COURSE_FIELDS_TYPE } from "../constants";
import { errorSnackbar } from "../snackbar";
import { isValidFileOrString } from "./get-file-url";

export const generateValidationSchemas = (
  fieldData: any,
  fieldKeys: any = {},
  comparer: any,
) => {
  const validator = comparer?.[fieldData?.[fieldKeys?.type]];
  if (!validator) return {};

  let schema = validator();
  if (fieldData?.[fieldKeys?.required]) {
    schema = schema.required(`${fieldData?.[fieldKeys?.required]} is required`);
  }
  return schema;
};

export const generateFormFields = (
  fieldData: any,
  fieldKeys: any = {},
  comparer: any,
) => {
  const type = comparer?.[fieldData?.[fieldKeys?.type]];

  if (!!!type) return;
  const field = {
    id: fieldData?._id,
    componentProps: {
      name: fieldData?.[fieldKeys.name],
      label: fieldData?.[fieldKeys?.name],
      required: fieldData?.[fieldKeys?.required] ?? false,
      placeholder: `Enter ${fieldData?.[fieldKeys?.name]}`,
      size: "small",
    },
    component: type,
  };
  return field;
};

export const generateDefaultValues = (
  fieldData: any,
  fieldKeys: any = {},
  comparer: any,
) => {
  const defaultValue =
    fieldData?.[fieldKeys?.defaultValue] ??
    comparer?.[fieldData?.[fieldKeys?.type]] ??
    "";
  return defaultValue;
};

export const generateDynamicForm = (
  data: any,
  comparer = {
    defaultValues: "",
    formFields: "",
    validationSchema: "",
  },
  fieldKeys: any = {
    name: "name",
    label: "name",
    required: "required",
    placeholder: "name",
    component: "fieldType",
  },
) => {
  const formFields: any[] = [];
  const validationSchemas: any = {};
  const defaultValues: any = {};

  if (data?.length === 0)
    return { formFields, validationSchemas, defaultValues };

  for (let i = 0; i < data?.length; i++) {
    const fieldData = data?.[i];
    const field = generateFormFields(
      fieldData,
      fieldKeys,
      comparer?.formFields,
    );
    const schema = generateValidationSchemas(
      fieldData,
      fieldKeys,
      comparer?.validationSchema,
    );
    const defaultValue = generateDefaultValues(
      fieldData,
      fieldKeys,
      comparer?.defaultValues,
    );
    defaultValues[fieldData?.[fieldKeys.name]] = defaultValue;
    validationSchemas[fieldData?.[fieldKeys.name]] = schema;
    if (!!field) {
      formFields.push(field);
    }
  }

  return { formFields, validationSchemas, defaultValues };
};

export const generateDynamicFieldsPayload = (
  fieldsData: any,
  formData: any,
  mainKeys: any = {},
) => {
  if (!!!fieldsData?.length) return [];
  const { value, dataToSend } = mainKeys;
  const mappedData = fieldsData?.map((field: any) => {
    const payload: any = {};
    for (const key in dataToSend) {
      if (key === value) {
        const fieldValue = formData?.[field?.[dataToSend?.[key]]];
        if (fieldValue instanceof Date) {
          payload[key] = isoDateString(fieldValue);
        } else {
          payload[key] = fieldValue;
        }
        continue;
      }
      payload[key] = field?.[dataToSend?.[key]];
    }
    return payload;
  });
  return mappedData;
};
export const transformCustomFieldsToObject = (
  customFieldsArray: any[],
  customFieldsDefinitions?: any[],
): Record<string, any> => {
  if (!Array.isArray(customFieldsArray) || customFieldsArray.length === 0) {
    return {};
  }
  const result: Record<string, any> = {};
  customFieldsArray.forEach((field) => {
    if (!field || typeof field !== "object") {
      return;
    }

    const fieldId = field?.fieldId || field?.id || field?._id;
    if (!fieldId) {
      return;
    }

    let fieldKey: string | undefined;
    let label: string | undefined;
    let valueKey: string | undefined;

    let fieldType: string | undefined;
    if (customFieldsDefinitions && Array.isArray(customFieldsDefinitions)) {
      const fieldDefinition = customFieldsDefinitions.find(
        (def: any) => def._id === fieldId || def.id === fieldId,
      );
      fieldKey = fieldDefinition?.fieldKey;
      label = fieldDefinition?.label;
      fieldType = fieldDefinition?.fieldType;
    }

    const keys = Object.keys(field).filter(
      (key) => key !== "id" && key !== "fieldId" && key !== "_id",
    );

    if (label && keys.includes(label)) {
      valueKey = label;
    } else if (fieldKey && keys.includes(fieldKey)) {
      valueKey = fieldKey;
    } else {
      valueKey = keys[0];
    }

    if (!valueKey) {
      return;
    }

    const value = field[valueKey];

    const resultKey = label || fieldKey || valueKey;

    if (value !== undefined && value !== null && value !== "") {
      const isFileInstance = value instanceof File;

      const isFileObject =
        typeof value === "object" &&
        !Array.isArray(value) &&
        (value.path || value.relativePath);

      const isFileUploadField =
        fieldType === "file_upload" || fieldType === "image";

      if ((isFileInstance || isFileObject) && isFileUploadField) {
        if (!result["file"]) {
          result["file"] = [];
        }

        result["file"].push({
          type: "file",
          key: label || fieldKey || valueKey,
        });
      } else if (isFileInstance) {
        result[resultKey] = value;
      } else if (Array.isArray(value)) {
        result[resultKey] = value;
      } else {
        result[resultKey] = value;
      }
    }
  });

  return result;
};
// renderFieldByType has been moved to @root/components/components/custom-fields/render-field-by-type.tsx
// Import it from there: import { renderFieldByType } from '@root/components'

interface FetchCustomFieldsParams {
  linkToBoard: any;
  getCustomFields: (params: { params: { status: string } }) => any;
  setCustomFieldsData: (data: { customFields: any[] }) => void;
  clearCustomFields: () => void;
  customFieldsDefinitionsRef?: { current: any[] };
  status?: string;
}

export const fetchCustomFields = async ({
  linkToBoard,
  getCustomFields,
  setCustomFieldsData,
  clearCustomFields,
  customFieldsDefinitionsRef,
  status = "active",
}: FetchCustomFieldsParams) => {
  if (!linkToBoard) {
    clearCustomFields();
    return;
  }

  try {
    const response = await getCustomFields({
      params: { status },
    }).unwrap();

    if (response?.customFields) {
      const customFields = response.customFields;
      setCustomFieldsData({ customFields });
      if (customFieldsDefinitionsRef) {
        customFieldsDefinitionsRef.current = customFields;
      }
    }
  } catch (error: any) {
    errorSnackbar(error?.data?.message);
  }
};

interface ClearCustomFieldsParams {
  setCustomFieldsData: (data: { customFields: any[] }) => void;
  setValue: (name: string, value: any) => void;
  customFieldsDefinitionsRef?: { current: any[] };
}

export const clearCustomFieldsData = ({
  setCustomFieldsData,
  setValue,
  customFieldsDefinitionsRef,
}: ClearCustomFieldsParams) => {
  setCustomFieldsData({ customFields: [] });
  if (customFieldsDefinitionsRef) {
    customFieldsDefinitionsRef.current = [];
  }
  setValue("customField", []);
  setValue("customFields", []);
};

// Helper functions for custom fields validation
const getFieldId = (fieldItem: any): string | null => {
  return fieldItem?.fieldId || fieldItem?.id || fieldItem?._id || null;
};

const findFieldDefinition = (fieldId: string, definitions: any[]) => {
  return definitions.find((cf: any) => cf._id === fieldId);
};

const getFieldLabel = (fieldDef: any, fieldId: string): string => {
  return fieldDef.label || fieldDef.fieldKey || fieldId;
};

const createFieldError = (
  context: any,
  fieldIndex: number,
  fieldLabel: string,
  message: string,
) => {
  return context.createError({
    path: `customFields.${fieldIndex}.${fieldLabel}`,
    message,
  });
};

const validateFieldValue = (
  value: any,
  fieldType: string,
  fieldDef: any,
  fieldIndex: number,
  fieldLabel: string,
  context: any,
): boolean | any => {
  if (value === undefined || value === null || value === "") {
    return createFieldError(
      context,
      fieldIndex,
      fieldLabel,
      `${fieldDef.label || "Field"} is required`,
    );
  }

  if (fieldType === CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT) {
    if (Array.isArray(value) && value.length === 0) {
      return createFieldError(
        context,
        fieldIndex,
        fieldLabel,
        `${fieldDef.label || "Field"} is required`,
      );
    }
  }

  if (fieldType === CUSTOM_COURSE_FIELDS_TYPE.FILE_UPLOAD) {
    if (!isValidFileOrString(value)) {
      return createFieldError(
        context,
        fieldIndex,
        fieldLabel,
        `${fieldDef.label || "Field"} must be a file or URL`,
      );
    }
  }

  return true;
};

export const validateCustomFieldsRequired = (
  customFieldsArray: any,
  context: any,
  customFieldsDefinitions: any[],
): boolean | any => {
  if (!customFieldsArray || !Array.isArray(customFieldsArray)) {
    return true;
  }

  for (let i = 0; i < customFieldsArray.length; i++) {
    const fieldItem = customFieldsArray[i];
    const fieldId = getFieldId(fieldItem);
    if (!fieldId) continue;

    const fieldDef = findFieldDefinition(fieldId, customFieldsDefinitions);
    if (!fieldDef || !fieldDef.required) continue;

    const fieldLabel = getFieldLabel(fieldDef, fieldId);
    const value = fieldItem[fieldLabel];
    const validationResult = validateFieldValue(
      value,
      fieldDef.fieldType,
      fieldDef,
      i,
      fieldLabel,
      context,
    );

    if (validationResult !== true) {
      return validationResult;
    }
  }

  return true;
};
