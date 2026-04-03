"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Box, Typography } from "@mui/material";
import {
  CommonSearch,
  CustomDrawer,
  CustomTable,
  DropdownButton,
  FilterButton,
  FilterButtonIcon,
  FormProvider,
  RefreshIcon,
  RhfDatePicker,
  SearchableSelect,
} from "@root/components";
import { ALL_TABLE_COLUMNS } from "../all-table/all-table.data";
import useAllTable from "../all-table/use-all-table";

const filterDrawerInputSx = {
  "& .MuiAutocomplete-root .MuiOutlinedInput-root, & .MuiDatePicker-root .MuiOutlinedInput-root":
    { height: "38px !important", minHeight: "38px !important", fontSize: "14px !important" },
  "& .MuiAutocomplete-root .MuiOutlinedInput-input, & .MuiDatePicker-root .MuiOutlinedInput-input":
    { padding: "8px 12px !important", fontSize: "14px !important" },
  "& .MuiAutocomplete-root .MuiTextField-root": { marginTop: "0 !important" },
} as const;

const filterLabelSx = { fontSize: 14, fontWeight: 500, color: "#212121", display: "block", mb: 1 };
interface ServiceProviderTableProps {
  status?: string;
}

const ServiceProviderTable = ({ status }: ServiceProviderTableProps) => {
  const {
    currentPage,
    totalPages,
    handlePageChange,
    handleSearchChange,
    tableData,
    isLoading,
    isError,
    isFetching,
    isSuccess,
    downloadOptions,
    isDrawerOpen,
    handleOpenDrawer,
    handleCloseDrawer,
    methods,
    handleSubmit,
    onApplyFilters,
    handleResetFilters,
    walletNetworkOptions,
    currencyOptions,
  } = useAllTable({ status });

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb="16px"
      >
        <Box>
          <CommonSearch
            label="Search..."
            startAdornment
            setSearchBy={handleSearchChange}
          />
        </Box>
        <Box display="flex" alignItems="start" gap={1.4}>
          <DropdownButton
            dropdownOptions={downloadOptions}
            btnVariant="outlined"
            endIcon={<KeyboardArrowDownIcon />}
            dropdownName="Download"
            size="small"
          />
          <FilterButton
            variant="commonWhite"
            startIcon={<FilterButtonIcon />}
            onClick={handleOpenDrawer}
          />
        </Box>
      </Box>

      <Box>
        <CustomTable
          columns={ALL_TABLE_COLUMNS}
          data={tableData}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          showSerialNo={false}
        />
      </Box>

      <CustomDrawer
        isDrawerOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title="Filters"
        footer={true}
        isFooterSection={true}
        isCancel={true}
        isOk={true}
        okText="Apply Filters"
        cancelText="Cancel"
        submitHandler={handleSubmit(onApplyFilters)}
        cancelBtnHandler={handleCloseDrawer}
        showResetIcon={true}
        onFooterActionSubmit={handleResetFilters}
        footerResetIcon={
          <RefreshIcon iconColor="#000000" width="20px" height="20px" />
        }
      >
        <FormProvider methods={methods}>
          <Box sx={filterDrawerInputSx}>
            <Box sx={{ mb: 2 }}>
              <Typography sx={filterLabelSx}>Wallet Network</Typography>
              <SearchableSelect
                name="walletNetwork"
                options={walletNetworkOptions}
                placeholder="Select Network"
                size="small"
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography sx={filterLabelSx}>Currency</Typography>
              <SearchableSelect
                name="currencyCode"
                options={currencyOptions}
                placeholder="Select Currency"
                size="small"
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={filterLabelSx}>Created Date</Typography>
                  <RhfDatePicker name="createdDate" size="small" fullWidth={true} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={filterLabelSx}>Completed Date</Typography>
                  <RhfDatePicker name="completedDate" size="small" fullWidth={true} />
                </Box>
              </Box>
            </Box>
          </Box>
        </FormProvider>
      </CustomDrawer>
    </Box>
  );
};

export default ServiceProviderTable;

