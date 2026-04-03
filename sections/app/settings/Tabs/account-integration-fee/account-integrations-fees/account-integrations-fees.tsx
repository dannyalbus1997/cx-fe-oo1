"use client";
import {
  BoxLayout,
  ItemGridLayout,
  CommonSearch,
  CustomTable,
  ContainerGridLayout,
} from "@root/components";
import useAccountIntegrationsFees from "./use-account-integrations-fees";
import { AccountIntegrationsFeesColumns } from "./account-integrations-fees.data";

function AccountIntegrationsFees() {
  const {
    setSearchQuery,
    handleView,
    handleEdit,
    handleStatusToggle,
    feePlanResponse,
    isLoading,
    isError,
    isSuccess,
    totalPages,
    currentPage,
    pageSize,
    onPageChange,
  } = useAccountIntegrationsFees();
  return (
    <BoxLayout>
    
        <ContainerGridLayout spacing={2} customStyles={{ mb: 3 }}>
          <ItemGridLayout xs={12} sm={12} lg={3}>
            <CommonSearch
              startAdornment={true}
              startIconPosition="start"
              label="Search..."
              setSearchBy={setSearchQuery}
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "40px",
                },
              }}
              size="small"
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <CustomTable
              columns={AccountIntegrationsFeesColumns({
                handleStatusToggle,
                handleView,
                handleEdit,
                currentPage,
                pageSize,
              })}
              data={feePlanResponse?.data?.records}
              isLoading={isLoading}
              isError={isError}
              isSuccess={isSuccess}
              isPagination={true}
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={onPageChange}
            />
          </ItemGridLayout>
        </ContainerGridLayout>
    </BoxLayout>
  );
}

export default AccountIntegrationsFees;
