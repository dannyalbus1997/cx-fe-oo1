"use client";

import {
  BoxLayout,
  CommonCard,
  CustomLoadingButton,
  CustomPagination,
  CustomTable,
  CustomTypography,
  ItemGridLayout,
  StackLayout,
} from "@root/components";
import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import { AddNoteModal } from "./add-note-modal";
import { useNotes } from "./use-notes";

export const Notes = ({ caseData }: { caseData?: CaseDetailsData | null }) => {
  const {
    columns,
    rows,
    isLoading,
    isError,
    totalPages,
    currentPage,
    handlePageChange,
    openAddModal,
    closeModal,
    modalOpen,
    isAddingNote,
    viewContent,
    handleSubmitNote,
  } = useNotes({ caseData });

  return (
    <ItemGridLayout xs={12}>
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
            onClick={openAddModal}
            variant="outlined"
          >
            Add Note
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
            columns={columns}
            data={rows}
            isLoading={isLoading}
            isError={isError}
            isSuccess={!isError}
            isFetching={false}
            isPagination={false}
            showSerialNo={false}
          />
        </BoxLayout>

        {!isLoading && !isError && totalPages > 1 && (
          <BoxLayout
            customStyles={{ mt: 2, display: "flex", justifyContent: "center" }}
          >
            <CustomPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </BoxLayout>
        )}
      </CommonCard>

      <AddNoteModal
        open={modalOpen}
        onClose={closeModal}
        isLoading={isAddingNote}
        viewContent={viewContent}
        onSubmit={handleSubmitNote}
      />
    </ItemGridLayout>
  );
};
