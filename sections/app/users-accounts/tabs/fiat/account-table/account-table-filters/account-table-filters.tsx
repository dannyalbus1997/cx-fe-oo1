'use client';
import {
  BoxLayout,
  CustomDrawer,
  FormProvider,
  RefreshIcon,
  RHFDateRangePicker,
  SearchableSelect,
} from "@root/components";
import {
  statusOptions,
  transferTypeOptions,
} from "./account-table-filters.data";
import { useAccountTableFilters } from "./use-account-table-filters";
import type { AccountTableFiltersProps } from "./account-table-filters.interface";

const AccountTableFilters = ({
  isDrawerOpen,
  handleCloseDrawer,
  setParams,
  params,
}: AccountTableFiltersProps) => {
  const { methods, onSubmit, handleSubmit, handleResetFilters } =
    useAccountTableFilters({ setParams, params, handleCloseDrawer });

  return (
    <CustomDrawer
      isDrawerOpen={isDrawerOpen}
      onClose={handleCloseDrawer}
      title="Filters"
      footer
      isFooterSection
      isCancel
      isOk
      okText="Apply Filters"
      cancelText="Cancel"
      submitHandler={handleSubmit(onSubmit)}
      cancelBtnHandler={handleCloseDrawer}
      showResetIcon
      onFooterActionSubmit={handleResetFilters}
      footerResetIcon={
        <RefreshIcon iconColor="#000000" width="20px" height="20px" />
      }
    >
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <BoxLayout
          customStyles={{ display: "flex", flexDirection: "column", gap: 1 }}
        >
          <SearchableSelect
            name="status"
            label="Status"
            placeholder="Select Status"
            options={statusOptions}
            size="small"
          />

          <SearchableSelect
            name="transferType"
            label="Transfer Type"
            placeholder="Select Transfer Type"
            options={transferTypeOptions}
            size="small"
          />

          <RHFDateRangePicker
            name="dateCreated"
            label="Date Created"
            size="small"
            fullWidth
            placeholder="dd/mm/yyyy"
          />
        </BoxLayout>
      </FormProvider>
    </CustomDrawer>
  );
};

export default AccountTableFilters;
