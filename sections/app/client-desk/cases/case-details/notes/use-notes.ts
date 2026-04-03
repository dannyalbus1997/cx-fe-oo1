"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  CaseDetailsData,
  CaseNoteEntry,
} from "@root/services/app/cases-api/cases-api";
import {
  useAddCaseNoteMutation,
  useGetCaseNotesQuery,
} from "@root/services/app/cases-api/cases-api";
import { getNotesColumns } from "./notes.data";
import type { NoteRow } from "./notes.data";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";
const NOTES_PAGE_SIZE = 3;

function formatNoteDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

function formatCreator(creator: CaseNoteEntry["creator"]): string {
  if (!creator) return "—";
  const name = [creator.firstName, creator.lastName].filter(Boolean).join(" ");
  return name || creator.email || "—";
}

function mapNoteRecordsToRows(records: CaseNoteEntry[]): NoteRow[] {
  if (!records?.length) return [];
  return records.map((entry) => ({
    id: entry.id,
    uploadedAt: formatNoteDate(entry.createdAt),
    note: entry.note ?? "—",
    uploadedBy: formatCreator(entry.creator),
  }));
}

export interface UseNotesParams {
  caseData?: CaseDetailsData | null;
}

export function useNotes({ caseData }: UseNotesParams) {
  const caseId = caseData?.id ?? "";

  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewNoteRow, setViewNoteRow] = useState<NoteRow | null>(null);

  const columns = useMemo(
    () =>
      getNotesColumns((row) => {
        setViewNoteRow(row);
      }),
    [],
  );

  const offset = (page - 1) * NOTES_PAGE_SIZE;

  const { data, isLoading, isError } = useGetCaseNotesQuery(
    {
      id: caseId,
      params: { limit: NOTES_PAGE_SIZE, offset },
    },
    { skip: !caseId },
  );

  const [addCaseNote, { isLoading: isAddingNote }] = useAddCaseNoteMutation();

  useEffect(() => {
    setPage(1);
  }, [caseId]);

  const rows = useMemo(
    () => mapNoteRecordsToRows(data?.records ?? []),
    [data?.records],
  );

  const meta = data?.meta;
  const totalPages = meta ? Math.max(1, Math.ceil(meta.total / meta.limit)) : 1;
  const currentPage = meta ? Math.floor(meta.offset / meta.limit) + 1 : page;

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const openAddModal = useCallback(() => setIsAddModalOpen(true), []);

  const closeModal = useCallback(() => {
    setIsAddModalOpen(false);
    setViewNoteRow(null);
  }, []);

  const isViewModalOpen = Boolean(viewNoteRow);
  const modalOpen = isAddModalOpen || isViewModalOpen;

  const viewContent = useMemo(
    () =>
      viewNoteRow
        ? {
            note: viewNoteRow.note,
            uploadedBy: viewNoteRow.uploadedBy,
            uploadedAt: viewNoteRow.uploadedAt,
          }
        : null,
    [viewNoteRow],
  );

  const handleSubmitNote = useCallback(
    async (data: { note?: string }) => {
      if (!caseId) return;
      try {
        await addCaseNote({
          id: caseId,
          note: data.note?.trim() ?? "",
        }).unwrap();
        successSnackbar("Note added to case successfully");
        setPage(1);
        setIsAddModalOpen(false);
      } catch (error: any) {
        const message =
          error?.data?.message ||
          (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ||
          "Failed to add note";
        errorSnackbar(message);
      }
    },
    [addCaseNote, caseId],
  );

  return {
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
  };
}
