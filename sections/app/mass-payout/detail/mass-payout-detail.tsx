"use client";

import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Stack,
  Grid2,
  Avatar,
  Button,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import {
  CommonCard,
  CommonSearch,
  CustomTable,
  ChipStatus,
} from "@root/components";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import {
  MassPayoutDetail1Icon,
  MassPayoutDetail2Icon,
  MassPayoutDetail3Icon,
  MassPayoutDetail4Icon,
} from "@root/images";

interface BeneficiaryDataItem {
  id: number;
  name: string;
  identifier: string;
  bankName: string;
  amount: string;
  status: string;
}

const BENEFICIARY_DATA: BeneficiaryDataItem[] = [
  {
    id: 1,
    name: "Cooper Levin",
    identifier: "***********876",
    bankName: "Barclay Bank",
    amount: "533.00",
    status: "Completed",
  },
  {
    id: 2,
    name: "Cooper Levin",
    identifier: "***********876",
    bankName: "Barclay Bank",
    amount: "533.00",
    status: "Completed",
  },
  {
    id: 3,
    name: "Cooper Levin",
    identifier: "***********876",
    bankName: "Barclay Bank",
    amount: "534.00",
    status: "Completed",
  },
];

const BENEFICIARY_COLUMNS: any = [
  {
    id: "name",
    accessorFn: (row: BeneficiaryDataItem) => row.name,
    header: "Name",
    cell: (info: any) => {
      const row = info.row.original;
      return (
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="textMdMedium" color="grayscale.800">
            {row.name}
          </Typography>
          <Typography variant="textSm" color="grayscale.500">
            {row.identifier}
          </Typography>
        </Stack>
      );
    },
    isSortable: true,
  },
  {
    id: "bankName",
    accessorFn: (row: BeneficiaryDataItem) => row.bankName,
    header: "Bank Name",
    cell: (info: any) => (
      <Typography variant="textMdMedium" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: true,
  },
  {
    id: "amount",
    accessorFn: (row: BeneficiaryDataItem) => row.amount,
    header: "Amount (€)",
    cell: (info: any) => (
      <Typography variant="textMdMedium" color="grayscale.800">
        €{info.getValue()}
      </Typography>
    ),
    isSortable: true,
  },
  {
    id: "status",
    accessorFn: (row: BeneficiaryDataItem) => row.status,
    header: "Status",
    cell: (info: any) => (
      <ChipStatus label={info.getValue()} type="success" size="small" />
    ),
    isSortable: true,
  },
];

const MassPayoutDetail = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchValue, setSearchValue] = useState("");

  // Filter beneficiaries based on search
  const filteredBeneficiaries = useMemo(() => {
    if (!searchValue) return BENEFICIARY_DATA;
    const searchLower = searchValue.toLowerCase();
    return BENEFICIARY_DATA.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.bankName.toLowerCase().includes(searchLower) ||
        item.identifier.includes(searchValue)
    );
  }, [searchValue]);

  // Paginate data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredBeneficiaries.slice(startIndex, endIndex);
  }, [filteredBeneficiaries, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(filteredBeneficiaries.length / rowsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (event: any) => {
    setRowsPerPage(event.target.value);
    setCurrentPage(1);
  };

  // Calculate totals
  const subtotal = BENEFICIARY_DATA.reduce(
    (sum, item) => sum + parseFloat(item.amount),
    0
  );
  const fees = 50;
  const totalAmount = subtotal + fees;

  return (
    <Grid2 container spacing={1} sx={{ p: 3, backgroundColor: "common.white" }}>
      <Grid2 size={{ xs: 12, md: 3 }}>
        {/* Batch Title Section */}
        <Box sx={{ mb: 3 }}>
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ mb: 0.5 }}
          >
            <Typography
              variant="textLgMedium"
              color="primary.light"
            >
              Monthly Payroll - Team A
            </Typography>
            <ChipStatus label="Instant" type="success" size="small" sx={{ borderRadius: "34px"}} />
          </Stack>
          <Typography variant="textXs" color="grayscale.500">
            PAY-6
          </Typography>
        </Box>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 9 }}>
        {/* Header Summary Cards */}
        <Grid2 container spacing={2} sx={{ mb: 3 }}>
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <CommonCard
              customStyles={{
                height: "100%",
                minHeight: "120px",
                border: "1px solid",
                borderColor: "grayscale.200",
                boxShadow: "none !important",
                mt: 0,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={MassPayoutDetail1Icon.src}
                  alt="Source Account"
                  sx={{
                    width: 50,
                    height: 50,
                    padding: 1,
                  }}
                />
                <Stack direction="column" spacing={0.5}>
                  <Typography variant="textSm" color="grayscale.500">
                    Source Account
                  </Typography>
                  <Typography variant="textMdMedium" color="grayscale.800">
                    Main Business Account
                  </Typography>
                  <Typography variant="textMd" color="grayscale.500">
                    *****1543
                  </Typography>
                </Stack>
              </Stack>
            </CommonCard>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <CommonCard
              customStyles={{
                height: "100%",
                minHeight: "120px",
                border: "1px solid",
                borderColor: "grayscale.200",
                boxShadow: "none !important",
                mt: 0,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={MassPayoutDetail2Icon.src}
                  alt="Transfer Method"
                  sx={{
                    width: 50,
                    height: 50,
                    padding: 1,
                  }}
                />
                <Stack direction="column" spacing={0.5}>
                  <Typography variant="textSm" color="grayscale.500">
                    Transfer Method
                  </Typography>
                  <Typography variant="textMdMedium" color="grayscale.800">
                    SWIFT
                  </Typography>
                  <Typography variant="textMd" color="grayscale.500">
                    EUR Currency
                  </Typography>
                </Stack>
              </Stack>
            </CommonCard>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <CommonCard
              customStyles={{
                height: "100%",
                minHeight: "120px",
                border: "1px solid",
                borderColor: "grayscale.200",
                boxShadow: "none !important",
                mt: 0,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={MassPayoutDetail3Icon.src}
                  alt="Created Date"
                  sx={{
                    width: 50,
                    height: 50,
                    padding: 1,
                  }}
                />
                <Stack direction="column" spacing={0.5}>
                  <Typography variant="textSm" color="grayscale.500">
                    Created Date
                  </Typography>
                  <Typography variant="textMdMedium" color="grayscale.800">
                    28 Oct-2020, 15:47
                  </Typography>
                  <Typography variant="textMd" color="grayscale.500">
                    10:00 AM
                  </Typography>
                </Stack>
              </Stack>
            </CommonCard>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }}>
            <CommonCard
              customStyles={{
                height: "100%",
                minHeight: "120px",
                border: "1px solid",
                borderColor: "grayscale.200",
                boxShadow: "none !important",
                mt: 0,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  src={MassPayoutDetail4Icon.src}
                  alt="Total Beneficiaries"
                  sx={{
                    width: 50,
                    height: 50,
                    padding: 1,
                  }}
                />
                <Stack direction="column" spacing={0.5}>
                  <Typography variant="textSm" color="grayscale.500">
                    Total Beneficiaries
                  </Typography>
                  <Typography variant="textMdMedium" color="grayscale.800">
                    03
                  </Typography>
                </Stack>
              </Stack>
            </CommonCard>
          </Grid2>
        </Grid2>

        {/* Beneficiaries Table Section */}
        <CommonCard customStyles={{ boxShadow: "none !important",borderColor: "grayscale.300" }}>
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="textLgMedium"
              color="grayscale.800"
            >
              Beneficiaries in Batch ({BENEFICIARY_DATA.length})
            </Typography>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1.5}
              mt={1}
            >
              <Box>
                <CommonSearch
                  label="Search..."
                  startAdornment
                  setSearchBy={setSearchValue}
                />
              </Box>
            </Box>
          </Box>

          <CustomTable
            columns={BENEFICIARY_COLUMNS}
            data={paginatedData}
            isLoading={false}
            isError={false}
            isSuccess={true}
            isFetching={false}
            isPagination={false}
          />

          {/* Custom Pagination */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mt={2}
            flexWrap="wrap"
            gap={2}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <FormControl size="small" sx={{ minWidth: 100 }}>
                <Select
                  value={rowsPerPage}
                  onChange={handleRowsPerPageChange}
                  sx={{
                    height: "32px",
                    fontSize: "14px",
                  }}
                >
                  <MenuItem value={10}>10 per page</MenuItem>
                  <MenuItem value={20}>20 per page</MenuItem>
                  <MenuItem value={50}>50 per page</MenuItem>
                </Select>
              </FormControl>
              <Typography variant="textSm" color="grayscale.600">
                Showing{" "}
                {Math.min(
                  (currentPage - 1) * rowsPerPage + 1,
                  filteredBeneficiaries.length
                )}{" "}
                -{" "}
                {Math.min(
                  currentPage * rowsPerPage,
                  filteredBeneficiaries.length
                )}{" "}
                out of {filteredBeneficiaries.length}
              </Typography>
            </Box>
            <Box
              display="flex"
              alignItems="center"
              sx={{
                border: "1px solid",
                borderColor: "grayscale.300",
                borderRadius: "8px",
                overflow: "hidden",
                width: "fit-content",
              }}
            >
              <Button
                variant="text"
                size="small"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                sx={{
                  borderRadius: 0,
                  borderRight: "1px solid",
                  borderColor: "grayscale.300",
                  color: "grayscale.800",
                  backgroundColor: "transparent !important",
                  textTransform: "none",
                  px: 2,
                  py: 0.75,
                  minWidth: "auto",
                  "&:disabled": {
                    color: "grayscale.400",
                  },
                  "&:hover": {
                    backgroundColor: "grayscale.50",
                  },
                }}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page, index) => (
                  <Button
                    key={page}
                    variant="text"
                    size="small"
                    onClick={() => handlePageChange(page)}
                    sx={{
                      borderRadius: 0,
                      borderRight:
                        index < totalPages - 1
                          ? "1px solid"
                          : "none",
                      borderColor: "grayscale.300",
                      color:
                        currentPage === page
                          ? "common.white"
                          : "grayscale.800",
                      backgroundColor:
                        currentPage === page
                          ? "primary.main"
                          : "transparent",
                      minWidth: "40px",
                      width: "40px",
                      height: "36px",
                      p: 0,
                      fontWeight: currentPage === page ? 700 : 400,
                      "&:hover": {
                        backgroundColor:
                          currentPage === page
                            ? "primary.main"
                            : "grayscale.50",
                      },
                    }}
                  >
                    {page}
                  </Button>
                )
              )}
              <Button
                variant="text"
                size="small"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                sx={{
                  borderRadius: 0,
                  color: "grayscale.800",
                  backgroundColor: "transparent !important",
                  textTransform: "none",
                  px: 2,
                  py: 0.75,
                  minWidth: "auto",
                  "&:disabled": {
                    color: "grayscale.400",
                  },
                  "&:hover": {
                    backgroundColor: "grayscale.50",
                  },
                }}
              >
                Next
              </Button>
            </Box>
          </Box>
        </CommonCard>

        {/* Financial Summary and Back Button */}
        <Box
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <CommonCard customStyles={{ minWidth: 300, mt: 0 ,backgroundColor: "grayscale.100",borderRadius: "12px",boxShadow: "none !important"}}>
            <Stack spacing={1.5}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="textSm" color="grayscale.500">
                  Subtotal
                </Typography>
                <Typography variant="textSm" color="grayscale.500">
                  €{subtotal.toFixed(2)}
                </Typography>
              </Box>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="textSm" color="grayscale.500">
                  Fees
                </Typography>
                <Typography variant="textSm" color="grayscale.500">
                  €{fees}
                </Typography>
              </Box>
              <Box
                sx={{
                  borderTop: "1px solid",
                  borderColor: "gray.300",
                  pt: 1,
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="textSmMedium" color="primary.dark">
                    Total Amount
                  </Typography>
                  <Typography variant="textSmMedium" color="primary.dark">
                    €{totalAmount.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </CommonCard>
        
        </Box>
        <Button
            variant="outlined"
            onClick={() => router.push(paths.massPayout.base)}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
                mt: 3,
                float: "right",
        }}
        size="small"
      >
        Back
      </Button>
    </Grid2>
  </Grid2>
);
};
export default MassPayoutDetail;
