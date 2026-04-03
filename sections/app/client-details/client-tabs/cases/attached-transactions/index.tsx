"use client";

import React, { useMemo, useState } from "react";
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
} from "@root/components";
import { useForm } from "react-hook-form";
import {
  ATTACHED_TRANSACTIONS_COLUMNS,
  ATTACHED_TRANSACTIONS_DATA,
} from "./attached-transactions.data";
import {
  ALL_TABLE_COLUMNS,
  ALL_TABLE_DATA,
} from "@root/sections/app/transactions/Tabs/all-table/all-table.data";

export const AttachedTransactions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSearchText, setModalSearchText] = useState("");
  const [modalPage, setModalPage] = useState(1);

  const pageSize = 10;

  const totalPages = Math.max(
    1,
    Math.ceil(ATTACHED_TRANSACTIONS_DATA.length / pageSize),
  );

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return ATTACHED_TRANSACTIONS_DATA.slice(start, start + pageSize);
  }, [currentPage]);

  const modalMethods = useForm({
    defaultValues: {},
  });

  const filteredModalData = useMemo(() => {
    if (!modalSearchText?.trim()) return ALL_TABLE_DATA;
    const q = modalSearchText.toLowerCase().trim();
    return ALL_TABLE_DATA.filter(
      (row:any) =>
        (row.transactionId ?? "").toLowerCase().includes(q) ||
        (row.customer ?? "").toLowerCase().includes(q) ||
        (row.beneficiary ?? "").toLowerCase().includes(q) ||
        (row.status ?? "").toLowerCase().includes(q) ||
        (row.amount ?? "").toLowerCase().includes(q) ||
        (row.debitCredit ?? "").toLowerCase().includes(q) ||
        (row.currency ?? "").toLowerCase().includes(q) ||
        (row.transferType ?? "").toLowerCase().includes(q)
    );
  }, [modalSearchText]);

  const modalTotalPages = Math.max(
    1,
    Math.ceil(filteredModalData?.length / pageSize),
  );

  const modalPagedData = useMemo(() => {
    const start = (modalPage - 1) * pageSize;
    return filteredModalData?.slice(start, start + pageSize);
  }, [filteredModalData, modalPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleModalSearchChange = (value: string) => {
    setModalSearchText(value ?? "");
    setModalPage(1);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalSearchText("");
    setModalPage(1);
  };

  return (
    <>
      <CommonCard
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
            customStyles={{ color: "grayscale.900", fontWeight: 600 }}
          >
            Attached Transactions
          </CustomTypography>
          <CustomLoadingButton
            onClick={() => setIsModalOpen(true)}
            variant="contained"
            customStyles={{ width: { xs: "100%", sm: "auto" } }}
          >
            + Add Transaction
          </CustomLoadingButton>
        </StackLayout>
        <BoxLayout customStyles={{ maxHeight: 400, overflow: "auto" }}>
          <CustomTable
            columns={ATTACHED_TRANSACTIONS_COLUMNS}
            data={pagedData}
            isLoading={false}
            isError={false}
            isSuccess={true}
            isFetching={false}
            isPagination={true}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            showSerialNo={false}
          />
        </BoxLayout>
      </CommonCard>

      <CustomModal
        open={isModalOpen}
        onClose={handleModalClose}
        title={"Add Transaction"}
        acceptText="Add Transaction"
        rejectText="Cancel"
        onAccept={() => {
          // TODO: Hook selection to attach to case
          handleModalClose();
        }}
        onReject={handleModalClose}
        maxWidth="lg"
        size="large"
        acceptButtonProps={{
          sx: { bgcolor: "primary.main", textTransform: "uppercase" },
        }}
      >
        <FormProvider methods={modalMethods}>
          <BoxLayout customStyle={{ mt: 2 }}>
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
              <CommonSearch
                label="Search..."
                startAdornment
                setSearchBy={handleModalSearchChange}
              />
            </StackLayout>
            <BoxLayout customStyle={{ maxHeight: 400, overflow: "auto" }}>
              <CustomTable
                columns={ALL_TABLE_COLUMNS}
                data={modalPagedData}
                isLoading={false}
                isError={false}
                isSuccess={true}
                isFetching={false}
                isPagination={true}
                totalPages={modalTotalPages}
                currentPage={modalPage}
                onPageChange={setModalPage}
                showSerialNo={false}
              />
            </BoxLayout>
          </BoxLayout>
        </FormProvider>
      </CustomModal>
    </>
  );
};

