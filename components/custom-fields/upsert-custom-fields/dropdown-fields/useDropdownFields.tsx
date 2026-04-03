"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

export const useDropdownFields = (props: any) => {
  const { name } = props;
  const { control, formState } = useFormContext();

  const errorMessage = formState?.errors?.[name]?.root?.message;

  const { fields, append, remove } = useFieldArray({
    control,
    name: name,
  });

  const appendField = () => {
    append({
      options: "",
    });
  };

  const removeField = (index: number) => {
    remove(index);
  };

  return {
    fields,
    appendField,
    removeField,
    errorMessage,
  };
};
