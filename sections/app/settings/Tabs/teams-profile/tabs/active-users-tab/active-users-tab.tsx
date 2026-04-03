import {
  BoxLayout,
  CommonSearch,
  CustomTable,
  FilterButton,
  FilterButtonIcon,
} from "@root/components";
import React from "react";
import {
  activeUsersTabTableColumns,
} from "./active-users-tab.data";
import useActiveUsersTab from "./use-active-users-tab";
import Filter from "./filter";

function ActiveUsers() {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    handleRowClick,
    methods,
    handleSubmit,
    onStatusChangeSubmit,
    isFilterDrawerOpen,
    handleFilter,
    handleCloseFilterDrawer,
    handleResetFilters,
    handleApplyFilters,
    filterMethods,
    usersData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    handleSearchChange,
    isUpdatingStatus,
  } = useActiveUsersTab();
  return (
    <BoxLayout>
      <BoxLayout
        customStyles={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          mb: 1.5,
        }}
      >
        <CommonSearch
          label="Search..."
          startAdornment
          setSearchBy={handleSearchChange}
        />
        <FilterButton
          variant="commonWhite"
          startIcon={<FilterButtonIcon />}
          onClick={handleFilter}
        />
      </BoxLayout>
      <BoxLayout>
        <CustomTable
          columns={activeUsersTabTableColumns({
            methods,
            handleSubmit,
            onStatusChangeSubmit,
            isUpdatingStatus,
          })}
          data={usersData}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          onSortByChange={handleSortByChange}
          onRowClick={handleRowClick}
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </BoxLayout>

      {/* Filter Drawer */}
      <Filter
        isDrawerOpen={isFilterDrawerOpen}
        onClose={handleCloseFilterDrawer}
        onReset={handleResetFilters}
        onApply={handleApplyFilters}
        filterMethods={filterMethods}
      />
    </BoxLayout>
  );
}

export default ActiveUsers;
