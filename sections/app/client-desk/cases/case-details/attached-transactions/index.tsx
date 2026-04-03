"use client";

import React from "react";
import {
  CommonSearch,
  CustomTable,
  CustomTypography,
  CustomModal,
  FormProvider,
  CommonCard,
  StackLayout,
  BoxLayout,
  CustomLoadingButton,
  ItemGridLayout,
} from "@root/components";
import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import { ATTACHED_TRANSACTIONS_COLUMNS } from "./attached-transactions.data";
import { ADD_TRANSACTION_MODAL_COLUMNS } from "@root/sections/app/client-desk/cases/add-case-modal/add-case-transactions-columns";
import { useAttachedTransactions } from "./use-attached-transactions";

export const AttachedTransactions = ({
  caseData,
  caseId,
}: {
  caseData?: CaseDetailsData | null;
  caseId?: string;
}) => {
  const {
    clientId,
    currentPage,
    handlePageChange,
    isModalOpen,
    openModal,
    closeModal,
    handleModalSearchChange,
    modalPage,
    setModalPage,
    modalTableRef,
    modalMethods,
    attachedRows,
    attachedTotalPages,
    pageSize,
    modalTransactionRows,
    isModalTransactionsLoading,
    modalTotal,
    modalTotalPages,
    isAddingTransactions,
    handleAddTransactions,
    modalPageSize,
  } = useAttachedTransactions({ caseData, caseId });

  return (
    <ItemGridLayout xs={12}>
      <CommonCard
        disableScroll
        customStyles={{
          mt: 2,
          border: "1px solid #E5E7EB",
          width: "100%",
        }}
      >
        <StackLayout
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          customStyles={{ mb: 2 }}
          spacing={1}
        >
          <CustomTypography
            variant="h6"
            customStyles={{ color: "grayscale.900" }}
          >
            Attached Transactions
          </CustomTypography>
          <CustomLoadingButton onClick={openModal} variant="outlined">
            Add Transaction
          </CustomLoadingButton>
        </StackLayout>
        <BoxLayout
          customStyles={{
            maxHeight: 400,
            overflow: "auto",
            scrollbarWidth: "none",
          }}
        >
          <CustomTable
            columns={ATTACHED_TRANSACTIONS_COLUMNS}
            data={attachedRows}
            isLoading={false}
            isError={false}
            isSuccess={true}
            isFetching={false}
            isPagination={attachedRows.length > pageSize}
            totalPages={attachedTotalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            showSerialNo={false}
          />
        </BoxLayout>
      </CommonCard>

      <CustomModal
        open={isModalOpen}
        onClose={closeModal}
        title="Add Transaction"
        acceptText="Add"
        rejectText="Cancel"
        onAccept={handleAddTransactions}
        onReject={closeModal}
        maxWidth="md"
        isLoading={isAddingTransactions}
        acceptButtonProps={{
          sx: { bgcolor: "primary.main", textTransform: "uppercase" },
        }}
      >
        <FormProvider methods={modalMethods}>
          <BoxLayout customStyles={{ mt: 2 }}>
            <StackLayout
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              flexWrap="wrap"
              gap={2}
              customStyles={{ mb: 2 }}
            >
              <CustomTypography
                variant="h6"
                customStyles={{
                  color: "grayscale.900",
                  fontWeight: 600,
                }}
              >
                Transactions
              </CustomTypography>
              {clientId && (
                <CommonSearch
                  label="Search..."
                  startAdornment
                  setSearchBy={handleModalSearchChange}
                />
              )}
            </StackLayout>
            {!clientId ? (
              <CustomTypography
                variant="body2"
                customStyles={{ color: "grayscale.600", py: 2 }}
              >
                No client linked to this case. Cannot load transactions.
              </CustomTypography>
            ) : (
              <BoxLayout customStyles={{ maxHeight: 400, overflow: "auto" }}>
                <CustomTable
                  ref={modalTableRef}
                  columns={ADD_TRANSACTION_MODAL_COLUMNS}
                  data={modalTransactionRows}
                  isLoading={isModalTransactionsLoading}
                  isError={false}
                  isSuccess={!isModalTransactionsLoading}
                  isFetching={false}
                  isPagination={modalTotalPages > 1}
                  totalPages={modalTotalPages}
                  currentPage={modalPage}
                  onPageChange={setModalPage}
                  showSerialNo={false}
                />
              </BoxLayout>
            )}
            {!isModalTransactionsLoading && modalTotal > 0 && clientId && (
              <CustomTypography
                variant="caption"
                customStyles={{
                  color: "grayscale.600",
                  display: "block",
                  mt: 1,
                }}
              >
                Showing {(modalPage - 1) * modalPageSize + 1} -{" "}
                {Math.min(modalPage * modalPageSize, modalTotal)} out of{" "}
                {modalTotal}
              </CustomTypography>
            )}
          </BoxLayout>
        </FormProvider>
      </CustomModal>
    </ItemGridLayout>
  );
};
