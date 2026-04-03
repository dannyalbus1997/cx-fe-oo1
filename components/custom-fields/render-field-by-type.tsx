import React from "react";
import {
  RHFTextField,
  UploadFileWithPreview,
  RhfDatePicker,
  SearchableSelect,
  SearchableSelectMultiple,
  BoxLayout,
} from "@root/components";
import { CUSTOM_COURSE_FIELDS_TYPE } from "./CustomFields.data";

export const renderFieldByType = (
  field: any,
  fieldPrefix: string,
  fieldLabel?: string,
) => {
  const {
    fieldType,
    label,
    fieldLabel: labelFromData,
    options = [],
    required = false,
  } = field;
  const actualFieldLabel = fieldLabel || label || labelFromData || field._id;
  const fieldName = `${fieldPrefix}${actualFieldLabel ? `.${actualFieldLabel}` : ""}`;

  const commonProps = {
    name: fieldName,
    label: label,
    size: "small" as const,
    required,
    fullWidth: true,
  };

  switch (fieldType) {
    case CUSTOM_COURSE_FIELDS_TYPE.TEXT:
      return <RHFTextField {...commonProps} placeholder={`Enter ${label}`} />;

    case CUSTOM_COURSE_FIELDS_TYPE.TEXT_AREA:
      return (
        <RHFTextField
          {...commonProps}
          placeholder={`Enter ${label}`}
          multiline
          fullWidth
          rows={3}
        />
      );

    case CUSTOM_COURSE_FIELDS_TYPE.NUMBER:
      return (
        <RHFTextField
          {...commonProps}
          type="number"
          placeholder={`Enter ${label}`}
          fullWidth
        />
      );

    case CUSTOM_COURSE_FIELDS_TYPE.FILE_UPLOAD:
      return (
        <BoxLayout customStyles={{ mb: 8 }}>
          <UploadFileWithPreview
            name={fieldName}
            accept={{
              "image/jpeg": [".jpeg", ".jpg"],
              "image/png": [".png"],
              "application/pdf": [".pdf"],
            }}
            dragText={`Upload ${label}`}
            required={required}
          />
        </BoxLayout>
      );

    case CUSTOM_COURSE_FIELDS_TYPE.DATE:
      return <RhfDatePicker {...commonProps} />;

    case CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN:
      return (
        <SearchableSelect
          {...commonProps}
          options={options || []}
          placeholder={`Select ${label}`}
        />
      );

    case CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT:
      return (
        <SearchableSelectMultiple
          {...commonProps}
          options={options || []}
          isOptionEqualToValue={(option, newValue) => {
            if (typeof option === "string" && typeof newValue === "string") {
              return option === newValue;
            }
            if (option?._id && newValue?._id) {
              return option._id === newValue._id;
            }
            if (option?.id && newValue?.id) {
              return option.id === newValue.id;
            }
            return option === newValue;
          }}
          getOptionLabel={(option) => {
            if (option === null || option === undefined) return "";
            if (typeof option === "string") return option;
            if (typeof option === "object") {
              return (
                option?.label || option?.name || option?.value || String(option)
              );
            }
            return String(option);
          }}
          placeholder={`Select ${label}`}
        />
      );

    default:
      return (
        <RHFTextField
          {...commonProps}
          placeholder={`Enter ${label}`}
          fullWidth
        />
      );
  }
};
