"use client";

import { DATA_TYPES, filteredEmptyValues, PAGINATION } from "@shared/utils";
import { useFormLib } from "./use-form-lib";
import { useCallback } from "react";

export const useGlobalFilter = (props: any) => {
  const {
    globalFiltersFormDefaultValues,
    setFilterValues,
    setPage,
    closePortal,
    filterValues,
  } = props;

  const { methods, handleSubmit, reset } = useFormLib({
    defaultValues: globalFiltersFormDefaultValues(filterValues),
  });

  const onSubmit = useCallback(
    (e?: React.BaseSyntheticEvent) => {
      return handleSubmit((formData: any) => {
        const filteredFormData = filteredEmptyValues(formData);
        setPage?.((prev: any) => {
          return typeof prev !== DATA_TYPES?.OBJECT
            ? PAGINATION?.CURRENT_PAGE
            : {
                ...prev,
                [PAGINATION?.PAGE_KEY_NAME]: PAGINATION?.CURRENT_PAGE,
              };
        });
        setFilterValues(filteredFormData);
        closePortal?.();
      })(e);
    },
    [closePortal, setFilterValues, handleSubmit, setPage],
  );

  const resetFilter = useCallback(() => {
    setFilterValues({});
    reset();
    closePortal?.();
  }, [setFilterValues, reset, closePortal]);

  return {
    resetFilter,
    onSubmit,
    methods,
  };
};
