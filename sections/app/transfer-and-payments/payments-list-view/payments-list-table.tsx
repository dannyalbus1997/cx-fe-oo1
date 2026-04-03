"use client";
import { InfoOutlined } from "@mui/icons-material";
import {
  CustomTable,
  CommonSearch,
  FilterButton,
  FilterButtonIcon,
  StackLayout,
  BoxLayout,
  CustomTypography,
  CustomTooltip,
} from "@root/components";
import { getPaymentsListTableColumns } from "./payments-list-table.data";
import usePaymentsListTable from "./use-payments-list-table";
import { ViewEditPayoutModal } from "./view-edit-payout-modal";
import { PaymentsListFilter } from "./payments-list-filter";
import { Dialog, Button, Divider } from "@mui/material";
const PaymentsListTable = () => {
 
  const {
    currentPage,
    totalPages,
    handlePageChange,
    transactionData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    handleApplyFilters,
    handleResetFilters,
    handleSearch,
    isModalOpen,
    setIsModalOpen,
    modalMode,
    selectedId,
    selectedRow,
    isDeleteAlertOpen,
    setIsDeleteAlertOpen,
    isFilterDrawerOpen,
    setIsFilterDrawerOpen,
    handleConfirmDelete,
    columnParams,
    params,
  } = usePaymentsListTable();
  return (
    <BoxLayout>
      <StackLayout
        direction="row"
        spacing={1}
        alignItems="center"
        customStyles={{ mb: 1 }}
      >
        <CustomTypography variant="xlMedium" color="primary.light">
          Scheduled Payments
        </CustomTypography>
        <CustomTooltip
          title="Only scheduled payments are displayed and managed in this section. Payments that have already been transferred are available in the transactions module."
          placement="top"
          tooltipBgColor="common.white"
          tooltipTextColor="grayscale.600"
          slotProps={{
            tooltip: {
              sx: {
                maxWidth: 350,
                fontSize: "12px",
                fontWeight: 400,
                boxShadow: 3,
                border: "1px solid #eee",
              },
            },
            arrow: {
              sx: {
                color: "#fff",
              },
            },
          }}
        >
          <InfoOutlined sx={{ fontSize: 18, color: "grayscale.500", cursor: "pointer" }} />
        </CustomTooltip>
      </StackLayout>
      <StackLayout
direction="row"
justifyContent="space-between"
alignItems="center"
spacing={2}
customStyles={{mb: 2, width: "100%"}}   
      >
        <BoxLayout>
          <CommonSearch label="Search..." startAdornment setSearchBy={handleSearch} />
        </BoxLayout>
        <FilterButton
          variant="commonWhite"
          startIcon={<FilterButtonIcon />}
          onClick={() => setIsFilterDrawerOpen(true)}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        />
      </StackLayout>
      <CustomTable
          columns={getPaymentsListTableColumns(columnParams as any)}
        data={transactionData?.data?.records}
        isLoading={isLoading}
        isError={isError}
        isSuccess={isSuccess}
        isFetching={isFetching }
        isPagination={true}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        showSerialNo={true}
        serialNoTitle="Sr. No."
      />

      {isFilterDrawerOpen && <PaymentsListFilter
        isDrawerOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        appliedFilters={{
          paymentFrequency: params.paymentFrequency,
          transferMethod: params.transferMethod,
          isActive: params.isActive,
        }}
      />}

      {isModalOpen && (
        <ViewEditPayoutModal
          open={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
          }}
          mode={modalMode}
          id={selectedId}
          rowData={selectedRow}
        />
      )}
      {<Dialog
      open={isDeleteAlertOpen}
      onClose={() => setIsDeleteAlertOpen(false)}
      maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: "24px" } }}
      
      >
        <BoxLayout p={2}>

        <BoxLayout style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>

        <CustomTypography variant="xlMedium" color="primary.light">Confirm Delete</CustomTypography>
        <CustomTypography sx={{cursor: "pointer"}} onClick={() => setIsDeleteAlertOpen(false)}>X</CustomTypography>
        </BoxLayout>
        <Divider sx={{mt:1}} />
        <BoxLayout py={2}>
          <CustomTypography variant="body1" color="common.comet">Are you sure you want to delete this scheduled payment?</CustomTypography>
        </BoxLayout>
        <BoxLayout  display="flex" gap={2}>
          <Button variant="commonWhite" size='small' fullWidth onClick={() => setIsDeleteAlertOpen(false)}>Cancel</Button>
        <Button variant="error" size='small' fullWidth onClick={handleConfirmDelete}>Delete</Button>
        </BoxLayout>
        </BoxLayout>
      </Dialog>}
    </BoxLayout>
  );
};

export default PaymentsListTable;

