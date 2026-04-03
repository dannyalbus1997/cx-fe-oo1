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
  NOTES_COLUMNS,
  NOTES_DATA,
} from "./notes.data";
import { AddNoteModal } from "./add-note-modal";

export const Notes = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pageSize = 10;
  const totalPages = Math.max(
    1,
    Math.ceil(NOTES_DATA.length / pageSize),
  );

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return NOTES_DATA.slice(start, start + pageSize);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <CommonCard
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
            Notes
          </CustomTypography>

          <CustomLoadingButton
            onClick={() => setIsModalOpen(true)}

          >
            + Add Note
          </CustomLoadingButton>

        </StackLayout>
        <BoxLayout customStyles={{ maxHeight: 400, overflow: "auto", scrollbarWidth: "none" }}>
          <CustomTable
            columns={NOTES_COLUMNS}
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

      <AddNoteModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(data) => {
          // TODO: API integration
          console.log("Add note:", data);
        }}
      />
    </>
  );
};
