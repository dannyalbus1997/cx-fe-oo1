"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BoxLayout,
  ChildrenCard,
  CommonSearch,
  CustomTable,
  DropdownButton,
  Button,
} from "@root/components";
import {
  INVOICES_TABLE_DATA,
  INVOICES_TABLE_COLUMNS,
  DOWNLOAD_OPTIONS,
} from "./Invoices.data";
import useInvoices from "./use-invoices";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MarkAsPaidModal from "./mark-as-paid-modal";
import { paths } from "@root/path";
import Snackbar from "@mui/material/Snackbar";

const OnBoardingInvoices = () => {
  const router = useRouter();
  const { handleSortByChange } = useInvoices();

  const [markAsPaidModalOpen, setMarkAsPaidModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleMarkAsPaidClick = (invoiceNumber: string) => {
    setSelectedInvoice(invoiceNumber);
    setMarkAsPaidModalOpen(true);
  };

  const handleMarkAsPaidConfirm = (referenceMessage: string) => {
    console.log("Mark as Paid confirmed:", selectedInvoice, referenceMessage);
    // Add your API call here
  };

  const handleViewClick = (invoiceNumber: string) => {
    router.push(`/onboarding/client-details/invoice/invoice-views`);
  };

  const handleResendEmail = (invoiceNumber: string) => {
    // Add your API call here to resend email
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleCreateInvoice = () => {
    router.push(`${paths.onboarding.createInvoice}?type=add`);
  };

  const handleEditClick = (invoiceId: number) => {
    router.push(`${paths.onboarding.createInvoice}?type=edit&id=${invoiceId}`);
  };

  return (
    <>
      <ChildrenCard
        title="James Smith"
        subtitle="jamessmith@gmail.com"
        customStyles={{
          padding: { xs: "16px", sm: "24px" },
        }}
        navigationBar={
          <BoxLayout
            customStyles={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: "12px", sm: "12px" },
              alignItems: { xs: "stretch", sm: "center" },
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <DropdownButton
              dropdownOptions={DOWNLOAD_OPTIONS}
              btnVariant="outlined"
              color="inherit"
              endIcon={<KeyboardArrowDownIcon />}
              dropdownName="Download"
              size="small"
            />
            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={handleCreateInvoice}
              sx={{
                backgroundColor: "grayscale.900",
                color: "common.white",
                "&:hover": {
                  backgroundColor: "grayscale.800",
                },
              }}
            >
              Create Invoice
            </Button>
          </BoxLayout>
        }
      >
        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <BoxLayout
            customStyles={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: "12px", sm: "16px" },
            }}
          >
            <BoxLayout
              customStyles={{
                width: { xs: "100%", sm: "auto" },
                minWidth: { xs: "100%", sm: "200px" },
                maxWidth: { xs: "100%", sm: "400px" },
              }}
            >
              <CommonSearch
                label="Q Search..."
                startAdornment
                endAdornment={false}
                width="100%"
              />
            </BoxLayout>
          </BoxLayout>

          <BoxLayout
            customStyles={{
              width: "100%",
              overflowX: { xs: "auto", sm: "visible" },
              "& .MuiTableRow-root": {
                "&:hover": {
                  backgroundColor: "background.paper !important",
                },
                cursor: "default !important",
              },
              "& .MuiTableBody-root .MuiTableRow-root": {
                "&:hover": {
                  backgroundColor: "background.paper !important",
                },
              },
            }}
          >
            <CustomTable
              columns={INVOICES_TABLE_COLUMNS(
                handleMarkAsPaidClick,
                handleViewClick,
                handleResendEmail,
                handleEditClick,
              )}
              data={INVOICES_TABLE_DATA}
              isLoading={false}
              isError={false}
              isSuccess={true}
              isFetching={false}
              isPagination={false}
              onSortByChange={handleSortByChange}
              onRowClick={undefined}
              showSerialNo={true}
              serialNoTitle="Sr."
            />
          </BoxLayout>
        </BoxLayout>
        <MarkAsPaidModal
          open={markAsPaidModalOpen}
          onClose={() => setMarkAsPaidModalOpen(false)}
          invoiceNumber={selectedInvoice}
          onConfirm={handleMarkAsPaidConfirm}
        />
      </ChildrenCard>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        message="Email send successfully"
        autoHideDuration={3000}
      />
    </>
  );
};

export default OnBoardingInvoices;
