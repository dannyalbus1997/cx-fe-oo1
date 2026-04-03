"use client";

import {
  BoxLayout,
  CommonSearch,
  ContainerGridLayout,
  CustomTable,
  ItemGridLayout,
} from "@root/components";
import { Button } from "@root/components/buttons";
import { FeePlansColumns } from "./fee-plans.data";
import useFeePlans from "./use-fee-plans";

type FeePlansProps = {
  onAddClick?: () => void;
};

function FeePlans({ onAddClick }: FeePlansProps) {
  const {
    setSearchQuery,
    handleView,
    handleEdit,
    feeProfilesData,
    handlePageChange,
    currentPage,
    totalPages,
    isGettingFeeProfiles,
  } = useFeePlans();

  return (
    <BoxLayout>
      <ContainerGridLayout spacing={2} customStyles={{ mb: 3 }}>
        <ItemGridLayout xs={12} md={onAddClick ? 8 : 12} lg={onAddClick ? 9 : 12}>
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
        {onAddClick && (
          <ItemGridLayout xs={12} md={4} lg={3} customStyles={{ display: "flex", justifyContent: { xs: "stretch", md: "flex-end" }, alignItems: "center" }}>
            <Button
              variant="contained"
              onClick={onAddClick}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              Add Fee Profile
            </Button>
          </ItemGridLayout>
        )}
        <ItemGridLayout xs={12}>
          <CustomTable
            columns={FeePlansColumns({
              handleView,
              handleEdit,
            })}
            data={feeProfilesData || []}
            isError={false}
            isSuccess={true}
            isLoading={isGettingFeeProfiles}
            isFetching={isGettingFeeProfiles}
            isPagination={true}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={(page: number) => handlePageChange(page)}
          />
        </ItemGridLayout>
      </ContainerGridLayout>
    </BoxLayout>
  );
}

export default FeePlans;
