"use client";

import React, { useMemo, useState } from "react";
import {
  BoxLayout,
  CommonCard,
  CustomLoadingButton,
  CustomTable,
  CustomTypography,
  StackLayout,
} from "@root/components";
import {
  DOCUMENTS_COLUMNS,
  DOCUMENTS_DATA,
} from "./documents.data";
import { AddDocumentModal } from "./add-document-modal";

export const Documents = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pageSize = 10;
  const totalPages = Math.max(
    1,
    Math.ceil(DOCUMENTS_DATA.length / pageSize),
  );

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return DOCUMENTS_DATA.slice(start, start + pageSize);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <CommonCard
        disableScroll
        customStyles={{
          border: "1px solid #E5E7EB",
          width: "100%",
        }}
      >
        <StackLayout
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          customStyles={{ mb: 2 }}
        >
          <CustomTypography
            variant="h6"
            customStyles={{ color: "grayscale.900", fontWeight: 600 }}
          >
            Documents
          </CustomTypography>

          <CustomLoadingButton
            onClick={() => setIsModalOpen(true)}
          >
            + Add Document
          </CustomLoadingButton>

        </StackLayout>
        <BoxLayout customStyles={{ maxHeight: 400, overflow: "auto", scrollbarWidth: "none" }}>
          <CustomTable
            columns={DOCUMENTS_COLUMNS}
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

      <AddDocumentModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(data) => {
          // TODO: API integration
          console.log("Upload document:", data);
        }}
      />
    </>
  );
};
