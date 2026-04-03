"use client";

import { useState } from "react";
import { PAGINATION } from "@root/utils";
import type { Note } from "./notes-card.interface";
import type { ViewNoteContent } from "./modal/add-notes-modal";
import { useGetCompanyNotesQuery } from "@root/services/app/companies/companies.api";

export const useNotesCard = () => {
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);
  const [viewNoteContent, setViewNoteContent] = useState<ViewNoteContent | null>(null);
  const [pagination, setPagination] = useState({
    limit: PAGINATION.PAGE_LIMIT,
    offset: PAGINATION.CURRENT_PAGE,
  });

  const { data: companyNotes, isLoading: isCompanyNotesLoading, refetch: refetchCompanyNotes } = useGetCompanyNotesQuery({
    limit: pagination.limit,
    offset: pagination.offset,
  });
  const companyNotesData = companyNotes?.data?.records;
  const totalPages = companyNotes?.data?.meta?.totalPages;
  const currentPage = companyNotes?.data?.meta?.totalPage;

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({
      ...prev,
      offset: (page - 1) * prev.limit,
    }));
  };

  const handleAddNoteClick = () => {
    setViewNoteContent(null);
    setIsAddNoteModalOpen(true);
  };

  const handleViewNoteClick = (note: Note) => {
    setViewNoteContent({
      note: note.note,
    });
    setIsAddNoteModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddNoteModalOpen(false);
    setViewNoteContent(null);
  };

  const handleNoteSuccess = () => {
    refetchCompanyNotes();
  };

  return {
    totalPages,
    currentPage,
    viewNoteContent,
    handlePageChange,
    companyNotesData,
    handleCloseModal,
    handleNoteSuccess,
    isAddNoteModalOpen,
    handleAddNoteClick,
    handleViewNoteClick,
    isCompanyNotesLoading,
  };
};

