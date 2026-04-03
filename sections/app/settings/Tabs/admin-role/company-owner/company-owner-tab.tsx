"use client";

import {
  CustomTable,
  CommonSearch,
  FilterButton,
  ContainerGridLayout,
  ItemGridLayout,
  BoxLayout,
} from "@root/components";
import { useCompanyOwner } from "./use-company-owner";
import Filter from "../filter";

const CompanyOwnerTab = () => {
  const {
    setSearchQuery,
    searchFilteredRoles,
    columns,
    handleFilter,
    isFilterDrawerOpen,
    handleCloseFilterDrawer,
    handleResetFilters,
    handleApplyFilters,
    filterMethods,
    isGettingRoles,
    handlePageChange,
    currentPage,
    totalPages,
  } = useCompanyOwner();

  return (
    <>
      <BoxLayout>
        {/* Search and Filter Section */}
        <ContainerGridLayout spacing={2} customStyles={{ mb: 3 }}>
          <ItemGridLayout xs={12} sm={12} md={8} lg={9}>
            <CommonSearch
              startAdornment={true}
              startIconPosition="start"
              label="Search..."
              setSearchBy={setSearchQuery}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={12} md={4} lg={3}>
            <BoxLayout
              customStyles={{
                display: "flex",
                justifyContent: { xs: "flex-start", sm: "flex-end" },
              }}
            >
              <FilterButton
                onClick={handleFilter}
                variant="outlined"
                sx={{ padding: "8px 12px" }}
              />
            </BoxLayout>
          </ItemGridLayout>
        </ContainerGridLayout>

        <CustomTable
          columns={columns}
          data={searchFilteredRoles || []}
          isLoading={isGettingRoles}
          isError={false}
          isSuccess={true}
          isFetching={isGettingRoles}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={(page: number) => handlePageChange(page)}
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
    </>
  );
};

export default CompanyOwnerTab;
