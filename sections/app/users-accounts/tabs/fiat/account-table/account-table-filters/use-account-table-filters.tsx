"use client";
import { useForm } from "react-hook-form";
import { PAGINATION } from "@root/utils/constants";
import { filtersDefaultValues } from "./account-table-filters.data";
import type { UseAccountTableFiltersProps } from "./account-table-filters.interface";

export const useAccountTableFilters = ({ setParams, params, handleCloseDrawer }: UseAccountTableFiltersProps) => {
  const methods = useForm<any>({
    defaultValues: filtersDefaultValues(params),
  });

  const { handleSubmit } = methods;

  const onSubmit = (values: any) => {
    const statusValue: any = values.status;
    const status = typeof statusValue === 'string' 
      ? statusValue 
      : statusValue?.label || statusValue?._id || undefined;

    const transferTypeValue: any = values.transferType;
    const transferDirection = typeof transferTypeValue === 'string'
      ? transferTypeValue
      : transferTypeValue?.label || transferTypeValue?._id || undefined;

    let dateFrom: string | undefined;
    let dateTo: string | undefined;
    
    const dateCreated: any = values.dateCreated;
    if (dateCreated?.startDate) {
      const startDate = new Date(dateCreated.startDate);
      if (!isNaN(startDate.getTime())) {
        dateFrom = startDate.toISOString().split('T')[0];
      }
    }
    
    if (dateCreated?.endDate) {
      const endDate = new Date(dateCreated.endDate);
      if (!isNaN(endDate.getTime())) {
        const nextDay = new Date(endDate);
        nextDay.setDate(nextDay.getDate() + 1);
        dateTo = nextDay.toISOString().split('T')[0];
      }
    }

    setParams((prev) => ({
      ...prev,
      status: status || undefined,
      transferDirection: transferDirection || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      offset: PAGINATION?.CURRENT_PAGE,
    }));

    handleCloseDrawer();
  };

  const handleResetFilters = () => {
    setParams((prev) => ({
      ...prev,
      status: undefined,
      transferDirection: undefined,
      dateFrom: undefined,
      dateTo: undefined,
      offset: PAGINATION?.CURRENT_PAGE,
    }));
    
    methods.reset({
      status: null,
      transferType: null,
      dateCreated: null,
    });
  };

  return {
    handleResetFilters,
    handleSubmit,
    onSubmit,
    methods,
  };
};

