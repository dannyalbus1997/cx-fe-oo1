"use client";
import {
  BasicCard,
  BoxLayout,
  StackLayout,
  CustomTable,
  CommonSearch,
  FilterButton,
  DropdownButton,
  FilterButtonIcon,
} from "@root/components";
import {
  ACCOUNT_TABLE_COLUMNS,
} from "./account-table.data";
import { useAccountTable } from "./use-account-table";
import TransactionDetailsModal from "./transaction-details-modal";
import AccountTableFilters from "./account-table-filters/account-table-filters";
import type { AccountTableProps } from "./account-table.interface";

const AccountTable = ({ selectedCard }: AccountTableProps) => {
  const {
    limit,
    params,
    isError,
    isSuccess,
    setParams,
    isLoading,
    totalPages,
    isFetching,
    currentPage,
    isModalOpen,
    handleSearch,
    handleDownload,
    dropdownOptions,
    transactionsData,
    handleCloseModal,
    handlePageChange,
    isOpenFilterDrawer,
    transactionsDetails,
    selectedTransaction,
    setIsOpenFilterDrawer,
    handleTransactionClick,
    handleNavigateToAccount,
    isTransactionsDetailsLoading,
  } = useAccountTable(selectedCard);

  return (
    <>
      <BasicCard customStyles={{
        display: "flex",
        flexDirection: "column",
        gap: 1
      }}>
        <StackLayout direction={{ xxs: "row" }} spacing={2} justifyContent={"space-between"}>
          <BoxLayout>
            <CommonSearch label="Search" setSearchBy={handleSearch} />
          </BoxLayout>
          <StackLayout direction={{ xxs: "row" }} spacing={2}>
            <BoxLayout>
              <DropdownButton
                dropdownName="Download"
                dropdownOptions={dropdownOptions}
                btnVariant="outlined"
                color="primary"
                size="medium"
                hasEndIcon={true}
              />
            </BoxLayout>
            <BoxLayout>
              <FilterButton
                variant="commonWhite"
                startIcon={<FilterButtonIcon />}
                onClick={() => setIsOpenFilterDrawer(true)}
              />
            </BoxLayout>
          </StackLayout>
        </StackLayout>

        <CustomTable
          columns={ACCOUNT_TABLE_COLUMNS(handleTransactionClick, handleNavigateToAccount, selectedCard?.currencyCode)}
          data={transactionsData}
          isSuccess={isSuccess}
          isLoading={isLoading}
          isError={isError}
          isFetching={isFetching}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          setPage={setParams}
          paginationPageKeyName="offset"
          paginationLimit={limit}
        />
      </BasicCard>

      {isModalOpen && selectedTransaction && (
        <TransactionDetailsModal
          open={isModalOpen}
          onClose={handleCloseModal}
          onDownload={handleDownload}
          transaction={transactionsDetails}
          isLoading={isTransactionsDetailsLoading}
        />
      )}

      {isOpenFilterDrawer && (
        <AccountTableFilters
          isDrawerOpen={isOpenFilterDrawer}
          handleCloseDrawer={() => setIsOpenFilterDrawer(false)}
          setParams={setParams}
          params={params}
        />
      )}
    </>
  );
};

export default AccountTable;
