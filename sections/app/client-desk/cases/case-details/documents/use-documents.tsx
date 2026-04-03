"use client";

import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import type { DocumentRecord } from "@root/services/app/documents/documents-api";
import {
  useCreateDocumentMutation,
  useDeleteDocumentMutation,
  useGetDocumentsQuery,
} from "@root/services/app/documents/documents-api";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { AddDocumentPayload } from "./add-document-modal/add-document-modal";
import { getDocumentsColumns, type DocumentRow } from "./documents.data";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";

const DOCUMENTS_PAGE_SIZE = 3;

function formatDocumentDate(dateStr: string): string {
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

function mapDocumentRecordsToRows(records: DocumentRecord[]): DocumentRow[] {
  if (!records?.length) return [];
  return records.map((doc: any) => ({
    id: doc.id ?? "",
    uploadedAt: formatDocumentDate(doc.createdAt ?? ""),
    documentName: doc.originalName ?? doc.filename ?? "—",
    uploadedBy: doc.uploadedBy ?? "—",
    mimeType: doc.mimeType,
  }));
}

export interface UseDocumentsParams {
  caseData?: CaseDetailsData | null;
}

export function useDocuments({ caseData }: UseDocumentsParams) {
  const entityId = caseData?.id ?? "";

  const [page, setPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewDocumentRow, setViewDocumentRow] = useState<DocumentRow | null>(
    null,
  );

  const offset = (page - 1) * DOCUMENTS_PAGE_SIZE;

  const { data, isLoading, isError } = useGetDocumentsQuery(
    {
      limit: DOCUMENTS_PAGE_SIZE,
      offset,
      entityType: "case",
      entityId,
    },
    { skip: !entityId },
  );

  const [createDocument, { isLoading: isUploadingDocument }] =
    useCreateDocumentMutation();
  const [deleteDocument, { isLoading: isDeletingDocument }] =
    useDeleteDocumentMutation();

  const handleDeleteDocument = useCallback(
    async (row: DocumentRow) => {
      if (!entityId) {
        errorSnackbar("Cannot delete: case or client not found.");
        return;
      }
      try {
        await deleteDocument({
          id: row.id,
          entityType: "case",
          entityId,
        }).unwrap();
        successSnackbar("Document deleted successfully");
        setPage(1);
      } catch (error: any) {
        const message =
          error?.data?.message ||
          (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ||
          "Failed to delete document";
        errorSnackbar(message);
      }
    },
    [deleteDocument, entityId],
  );

  const columns = useMemo(
    () =>
      getDocumentsColumns(handleDeleteDocument, isDeletingDocument, (row) =>
        setViewDocumentRow(row),
      ),
    [handleDeleteDocument, isDeletingDocument],
  );

  useEffect(() => {
    setPage(1);
  }, [entityId]);

  const rows = useMemo(
    () => mapDocumentRecordsToRows(data?.data?.records ?? []),
    [data?.data?.records],
  );

  const meta = data?.data?.meta;
  const totalPages = Math.max(1, meta?.pages ?? 1);
  const currentPage = meta?.page ?? page;

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const openAddModal = useCallback(() => setIsAddModalOpen(true), []);

  const closeModal = useCallback(() => {
    setIsAddModalOpen(false);
    setViewDocumentRow(null);
  }, []);

  const isViewModalOpen = Boolean(viewDocumentRow);
  const modalOpen = isAddModalOpen || isViewModalOpen;

  const viewContent = useMemo(
    () =>
      viewDocumentRow
        ? {
            id: viewDocumentRow.id,
            documentName: viewDocumentRow.documentName,
            uploadedAt: viewDocumentRow.uploadedAt,
            uploadedBy:
              typeof viewDocumentRow.uploadedBy === "string"
                ? viewDocumentRow.uploadedBy
                : `${viewDocumentRow.uploadedBy?.firstName ?? ""} ${
                    viewDocumentRow.uploadedBy?.lastName ?? ""
                  }`.trim() || undefined,
            mimeType: viewDocumentRow.mimeType,
          }
        : null,
    [viewDocumentRow],
  );

  const handleSubmitDocument = useCallback(
    async (payload: AddDocumentPayload) => {
      if (!entityId) {
        errorSnackbar("Cannot upload: case or client not found.");
        return;
      }
      const formData = new FormData();
      formData.append("files", payload.file);
      formData.append("entityType", "case");
      formData.append("entityId", entityId);
      if (payload.fileName) formData.append("fileName", payload.fileName);
      if (payload.documentType)
        formData.append("documentType", payload.documentType);
      try {
        await createDocument(formData).unwrap();
        successSnackbar("Document uploaded successfully");
        setPage(1);
        setIsAddModalOpen(!isAddModalOpen);
      } catch (error: any) {
        const message =
          error?.data?.message ||
          (Array.isArray(error?.data?.errors) && error?.data?.errors?.[0]) ||
          "Failed to upload document";
        errorSnackbar(message);
      }
    },
    [createDocument, entityId, isAddModalOpen],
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
    isUploadingDocument,
    viewContent,
    caseId: entityId,
    handleSubmitDocument,
  };
}
