import {
  RhfDatePicker,
  RHFTextField,
  SearchableSelect,
  SearchableSelectMultiple,
} from "../rhf";

export const ALLOWED_FILE_TYPES = ["pdf", "jpg", "png"];

export const CUSTOM_COURSE_FIELDS_TYPE: any = {
  TEXT: "text",
  TEXT_AREA: "text_area",
  NUMBER: "number",
  DROPDOWN: "dropdown",
  MULTI_SELECT: "multi_select",
  FILE_UPLOAD: "file_upload",
  DATE: "date",
  CHECKBOX: "checkbox",
  RADIO: "radio",
};

export const DEFAULT_FIELD_TYPE_COMPONENT = {
  [CUSTOM_COURSE_FIELDS_TYPE.TEXT]: RHFTextField,
  [CUSTOM_COURSE_FIELDS_TYPE.TEXT_AREA]: RHFTextField,
  [CUSTOM_COURSE_FIELDS_TYPE.NUMBER]: RHFTextField,
  [CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN]: SearchableSelect,
  [CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT]: SearchableSelectMultiple,
  [CUSTOM_COURSE_FIELDS_TYPE.FILE_UPLOAD]: RHFTextField,
  [CUSTOM_COURSE_FIELDS_TYPE.DATE]: RhfDatePicker,
  [CUSTOM_COURSE_FIELDS_TYPE.CHECKBOX]: SearchableSelect,
};

export const DEFAULT_FIELD_VALUE_OPTIONS = {
  [CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN]: null,
  [CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT]: [],
  [CUSTOM_COURSE_FIELDS_TYPE.CHECKBOX]: null,
};

export const CUSTOM_COURSE_FIELDS_STATUS: any = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const courseFieldsTypeOptions: any = [
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.TEXT,
    label: "Text",
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.TEXT_AREA,
    label: "Text Area",
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.NUMBER,
    label: "Number",
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN,
    label: "Dropdown",
    hasDropdownFields: true,
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT,
    label: "Multi Select",
    hasDropdownFields: true,
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.FILE_UPLOAD,
    label: "File Upload",
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.DATE,
    label: "Date",
  },
  {
    _id: CUSTOM_COURSE_FIELDS_TYPE.CHECKBOX,
    label: "Checkbox",
  },
];

export const DROPDOWN_FIELDS_OPTIONS = [
  CUSTOM_COURSE_FIELDS_TYPE.MULTI_SELECT,
  CUSTOM_COURSE_FIELDS_TYPE.DROPDOWN,
];

export const customFields: any = {
  courseFields: {
    fieldTypeOptions: courseFieldsTypeOptions,
    fieldStatus: CUSTOM_COURSE_FIELDS_STATUS,
    fieldTypes: CUSTOM_COURSE_FIELDS_TYPE,
    dropdownFieldsOptions: DROPDOWN_FIELDS_OPTIONS,
  },
};
