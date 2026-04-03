"use client";

import React from "react";
import { motion } from "framer-motion";
import { AddNoteModal } from "./modal";
import { useNotesCard } from "./use-notes-card";
import { notesCardStyles } from "./notes-card.styles";
import { getNotesTableColumns } from "./notes-card.data";
import type { NotesCardProps } from "./notes-card.interface";
import { Button as CustomButton } from "@root/components/buttons";
import { CommonCard, CustomTable, BoxLayout, StackLayout, CustomTypography } from "@root/components";

const NotesCard: React.FC<NotesCardProps> = ({
  onAddNoteClick,
  onViewNoteClick,
}) => {
  const {
    totalPages,
    currentPage,
    viewNoteContent,
    handleCloseModal,
    handlePageChange,
    companyNotesData,
    handleNoteSuccess,
    handleAddNoteClick,
    isAddNoteModalOpen,
    handleViewNoteClick,
    isCompanyNotesLoading,
  } = useNotesCard();

  return (
    <BoxLayout
      component={motion.div}
      initial={notesCardStyles.container.initial}
      animate={notesCardStyles.container.animate}
      transition={notesCardStyles.container.transition}
      whileHover={notesCardStyles.container.whileHover}
    >
      <CommonCard
        customStyles={notesCardStyles.card}
      >
        <StackLayout spacing={2}>
          <BoxLayout
            customStyles={notesCardStyles.headerContainer}
          >
            <CustomTypography variant="textLgBold" color="grayscale.800">
              Notes
            </CustomTypography>
            <CustomButton
              variant="outlined"
              size="small"
              onClick={handleAddNoteClick}
            >
              Add Note
            </CustomButton>
          </BoxLayout>

          <BoxLayout>
            <CustomTable
              columns={getNotesTableColumns(handleViewNoteClick)}
              data={companyNotesData}
              isLoading={isCompanyNotesLoading}
              isError={false}
              isSuccess={true}
              isFetching={false}
              isPagination={true}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </BoxLayout>
        </StackLayout>
      </CommonCard>

      {!onAddNoteClick && !onViewNoteClick && (
        <AddNoteModal
          open={isAddNoteModalOpen}
          onClose={handleCloseModal}
          onSuccess={handleNoteSuccess}
          viewContent={viewNoteContent}
        />
      )}
    </BoxLayout>
  );
};

export default NotesCard;
