import { generateUniqueIds, validationSchema } from "@shared/utils";
import { RhfCheckbox, RHFTextField, SearchableSelect } from "../../rhf";
import {
  customFields,
  DEFAULT_FIELD_TYPE_COMPONENT,
  CUSTOM_COURSE_FIELDS_TYPE,
} from "../CustomFields.data";
import { DropdownFields } from "./dropdown-fields";

export const validateAtLeastOneOption = (value: any): boolean => {
  if (!value || !Array.isArray(value)) return false;
  return value.some((field: any) => {
    const option = field?.options;
    if (!option) return false;
    const trimmedOption = typeof option === "string" ? option.trim() : option;
    return trimmedOption !== "";
  });
};

export const validateNoDuplicateOptions = (value: any): boolean => {
  if (!value || !Array.isArray(value)) return true;
  const filledOptions = value
    .map((field: any) => {
      const option = field?.options;
      return typeof option === "string" ? option.trim() : option;
    })
    .filter((option: any) => option && option !== "");
  const uniqueOptions = new Set(
    filledOptions.map((option: any) =>
      typeof option === "string" ? option.toLowerCase() : String(option),
    ),
  );
  return filledOptions.length === uniqueOptions.size;
};

export const upsertCustomFieldsFormDefaultValues = (data?: any) => {
  const options = data?.options;
  return {
    label: data?.label ?? "",
    type: data?.fieldType
      ? { _id: data?.fieldType, label: data?.fieldType }
      : null,
    defaultValue: data?.defaultValue ?? "",
    required: data?.required ?? false,
    order: data?.order ?? 0,
    dropdownFields: options?.length
      ? options.map((option: any) => ({ options: option ?? "" }))
      : [{ options: "" }],
    status: data?.status ?? "",
    fieldKey: data?.fieldKey ?? generateUniqueIds(),
  };
};

export const upsertCustomFieldsFormValidationSchema =
  validationSchema.objectShape({
    label: validationSchema
      .schema()
      .label("Field Label")
      .string()
      .required()
      .build(),
    type: validationSchema
      .schema()
      .label("Field Type")
      .mixed()
      .nullable()
      .required()
      .build(),
    defaultValue: validationSchema
      .schema()
      .label("Default Value")
      .mixed()
      .nullable()
      .build(),
    required: validationSchema
      .schema()
      .label("Required Field")
      .boolean()
      .required()
      .build(),
    dropdownFields: validationSchema
      .schema()
      .label("Dropdown Fields")
      .array()
      .when("type", {
        is: (type: any) => {
          const fieldTypeId = type?._id;
          return (
            fieldTypeId === CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN ||
            fieldTypeId === CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT
          );
        },
        then: (schema: any) =>
          schema
            .required("Dropdown fields are required")
            .test(
              "at-least-one-option",
              "At least one option is required",
              validateAtLeastOneOption,
            )
            .test(
              "no-duplicate-options",
              "Options cannot be repeated",
              validateNoDuplicateOptions,
            ),
        otherwise: (schema: any) => schema.notRequired(),
      })
      .build(),
  });

export const upsertCustomFieldsFormFieldsDynamic = ({
  fieldsType,
  isDropdown,
  selectedFieldType,
  dropdownFields,
  onFieldTypeChange,
}: any) => {
  const fieldTypes = customFields?.[fieldsType]?.fieldTypes;
  const isCheckbox = selectedFieldType === fieldTypes?.CHECKBOX;
  const isNumber = selectedFieldType === fieldTypes?.NUMBER;
  const isFileUpload = selectedFieldType === fieldTypes?.FILE_UPLOAD;

  const getDefaultValueOptions = () => {
    if (isDropdown) {
      return (
        dropdownFields
          ?.filter((field: any) => !!field?.options)
          ?.map((field: any) => field?.options) ?? []
      );
    }
    return isCheckbox ? ["true", "false"] : [];
  };

  return [
    {
      _id: 1,
      component: RHFTextField,
      componentProps: {
        name: "label",
        label: "Field Label",
        placeholder: "Field Label",
        required: true,
      },
    },
    {
      _id: 2,
      component: RHFTextField,
      componentProps: {
        name: "fieldKey",
        label: "Field Key",
        placeholder: "Field Key",
        disabled: true,
        size: "small",
      },
    },
    {
      _id: 3,
      component: SearchableSelect,
      componentProps: {
        name: "type",
        label: "Field Type",
        placeholder: "Field Type",
        required: true,
        options: customFields?.[fieldsType]?.fieldTypeOptions as any,
        getOptionLabel: (option: any) => option?.label,
        onChangeHandler: onFieldTypeChange,
      },
    },
    ...(isDropdown
      ? [
          {
            _id: 4,
            component: DropdownFields,
            componentProps: {
              name: "dropdownFields",
            },
          },
        ]
      : []),
    ...(!isFileUpload
      ? [
          {
            _id: 5,
            component:
              DEFAULT_FIELD_TYPE_COMPONENT?.[selectedFieldType] ?? RHFTextField,
            componentProps: {
              name: "defaultValue",
              label: "Default Value",
              placeholder: "Default Value",
              type: isNumber ? "number" : "text",
              ...([
                fieldTypes?.CHECKBOX,
                fieldTypes?.MULTI_SELECT,
                fieldTypes?.DROPDOWN,
              ].includes(selectedFieldType) && {
                isOptionEqualToValue: (option: any, newValue: any) =>
                  option === newValue,
                options: getDefaultValueOptions(),
                getOptionLabel: (option: any) => {
                  if (option == null || Array.isArray(option)) return "";
                  if (typeof option === "string") return option;
                  return option?.label || String(option) || "";
                },
              }),
            },
          },
        ]
      : []),
    {
      _id: 6,
      component: RhfCheckbox,
      componentProps: {
        name: "required",
        label: "Required Field",
      },
    },
  ];
};
