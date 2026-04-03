"use client";
import { ChildrenCard } from "@root/components";
import {
  BoxLayout,
  CustomTable,
  CommonSearch,
  ItemGridLayout,
  ContainerGridLayout,
} from "@root/components";
import { DeductionDetailsColumns } from "./deduction-details.data";
import useDeductionDetails from "./use-deduction-details";

function DeductionDetails() {
  const {
    setSearchQuery,
    deductionDetails,
    isLoadingDeductionDetails,
    onPageChange,
    totalPages,
    currentPage,
    pageSize,
  } = useDeductionDetails();
  return (
    <ChildrenCard
      title="Deduction Details"
      actionBtn={false}
      subtitle="Amount deducted for account integration"
    >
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
              columns={DeductionDetailsColumns({
                currentPage,
                pageSize,
              })}
              data={deductionDetails?.data?.records || []}
              isError={false}
              isSuccess={true}
              isLoading={isLoadingDeductionDetails}
              isPagination={true}
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={onPageChange}
            />
          </ItemGridLayout>
        </ContainerGridLayout>
      </BoxLayout>
    </ChildrenCard>
  );
}

export default DeductionDetails;
