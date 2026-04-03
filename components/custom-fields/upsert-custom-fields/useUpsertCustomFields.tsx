"use client";

import { useForm } from "react-hook-form";
import {
  upsertCustomFieldsFormDefaultValues,
  upsertCustomFieldsFormFieldsDynamic,
  upsertCustomFieldsFormValidationSchema,
} from "./UpsertCustomFields.data";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCallback, useEffect } from "react";
import {
  ALLOWED_FILE_TYPES,
  customFields,
  DEFAULT_FIELD_VALUE_OPTIONS,
} from "../CustomFields.data";

export const useUpsertCustomFields = (props: any) => {
  const {
    setIsPortalOpen,
    submitCustomFields,
    isPortalOpen,
    singleFetchQuery,
    fieldsType,
  } = props;

  const fieldId = isPortalOpen?.data?._id;

  const { data, isLoading, isFetching, isError, refetch } = singleFetchQuery?.(
    { id: fieldId },
    {
      skip: !fieldId,
      refetchOnMountOrArgChange: true,
    },
  );

  const methods = useForm<any>({
    defaultValues: upsertCustomFieldsFormDefaultValues({
      status: customFields?.[fieldsType]?.fieldStatus?.ACTIVE,
    }),
    resolver: yupResolver<any>(upsertCustomFieldsFormValidationSchema),
  });

  const { handleSubmit, reset, watch, resetField } = methods;

  const closePortal = () => {
    setIsPortalOpen({ isOpen: false, data: null });
  };

  const selectedFieldType = watch("type")?._id;

  const onFieldTypeChange = useCallback(() => {
    resetField("dropdownFields", {
      defaultValue: [{ options: "" }],
    });
    resetField("defaultValue", {
      defaultValue: DEFAULT_FIELD_VALUE_OPTIONS?.[selectedFieldType] ?? "",
    });
  }, [resetField, selectedFieldType]);

  const dropdownFields = watch("dropdownFields");

  const isDropdown: any =
    customFields?.[fieldsType]?.dropdownFieldsOptions?.includes(
      selectedFieldType,
    );

  const customFieldsFormFields = upsertCustomFieldsFormFieldsDynamic({
    fieldsType,
    isDropdown,
    selectedFieldType,
    dropdownFields,
    onFieldTypeChange,
  });

  const onSubmit = async (formData: any) => {
    const fieldType = formData?.type?._id;
    const isFileUpload =
      fieldType === customFields?.[fieldsType]?.fieldTypes?.FILE_UPLOAD;

    const body = {
      label: formData?.label,
      fieldType,
      required: formData?.required,
      default: false,
      fieldKey: formData?.fieldKey,
      status: formData?.status,
      order: formData?.order,
      defaultValue: formData?.defaultValue,
      ...(isDropdown && {
        options:
          formData?.dropdownFields?.map((field: any) => field?.options) ?? [],
      }),
      ...(isFileUpload && {
        allowMultipleFiles: false,
        allowedFileTypes: ALLOWED_FILE_TYPES,
      }),
    };

    await submitCustomFields({ body, reset });
  };

  useEffect(() => {
    if (fieldId) {
      reset(upsertCustomFieldsFormDefaultValues(data?.data));
    }
  }, [data?.data, reset, fieldId]);

  return {
    methods,
    customFieldsFormFields,
    onSubmit,
    closePortal,
    handleSubmit,
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
    fieldId,
  };
};
