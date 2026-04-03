"use client";

import {
  CustomDrawer,
  FormProvider,
  SearchableSelect,
  RHFDateRangePicker,
  BoxLayout,
} from "@root/components";
import { roleNameOptions, userStatusOptions } from "./filter.data";

interface FilterProps {
  isDrawerOpen: boolean;
  onClose: () => void;
  onReset: () => void;
  onApply: () => void;
  filterMethods: any;
}

const Filter = ({
  isDrawerOpen,
  onClose,
  onReset,
  onApply,
  filterMethods,
}: FilterProps) => {
  return (
    <CustomDrawer
      title="Filters"
      isDrawerOpen={isDrawerOpen}
      onClose={onClose}
      okText="Apply"
      cancelText="Cancel"
      submitHandler={onApply}
      isCancel={true}
      footer={true}
      isOk={true}
      showResetIcon={true}
      onFooterActionSubmit={onReset}
      footerActionText="Reset"
    >
      <FormProvider methods={filterMethods.methods}>
        <BoxLayout
          customStyles={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* Role Name */}
          <SearchableSelect
            name="roleName"
            label="Role Name"
            placeholder="Select"
            options={roleNameOptions}
            getOptionLabel={(option) => option.label}
          />

          {/* User Status */}
          <SearchableSelect
            name="userStatus"
            label="User Status"
            placeholder="Select"
            options={userStatusOptions}
            getOptionLabel={(option) => option.label}
          />

          {/* Created Date */}
          <RHFDateRangePicker
            name="createdDate"
            label="Created Date"
            size="small"
            fullWidth
            placeholder="mm/dd/yyyy"
          />

          <RHFDateRangePicker
            name="lastUpdatedDate"
            label="Last Updated Date"
            size="small"
            fullWidth
            placeholder="mm/dd/yyyy"
          />
        </BoxLayout>
      </FormProvider>
    </CustomDrawer>
  );
};

export default Filter;
