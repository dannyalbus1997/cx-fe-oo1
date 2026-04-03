"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import type { UploadDocumentFormValues } from "../types";
import {
  useGetDocumentsQuery,
  useLazyGetDocumentByIdQuery,
  useDeleteDocumentMutation,
} from "@root/services/app/documents/documents-api";
import {
  useGetTransactionNotesQuery,
  useCreateTransactionNoteMutation,
  useGetTransactionHistoryQuery,
  useGetTransactionMonitoringQuery,
} from "@root/services/app/transactions/transaction-api";
import toast from "react-hot-toast";

export function useTransactionDetailsRightColumn(transactionId?: string) {
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [noteDescription, setNoteDescription] = useState("");
  const [viewNoteContent, setViewNoteContent] = useState<string | null>(null);
  const [isUploadDocumentOpen, setIsUploadDocumentOpen] = useState(false);
  const [isViewDocumentOpen, setIsViewDocumentOpen] = useState(false);
  const [viewDocumentUrl, setViewDocumentUrl] = useState<string | null>(null);
  const [isDeleteDocumentModalOpen, setIsDeleteDocumentModalOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  const uploadDocumentMethods = useForm<UploadDocumentFormValues>({
    defaultValues: {
      document: null,
    },
  });

  const handleUploadDocumentSubmit = () => {
    // TODO: Handle actual document upload logic
    setIsUploadDocumentOpen(false);
    uploadDocumentMethods.reset();
  };

  const [createTransactionNote, { isLoading: isAddingNote }] =
    useCreateTransactionNoteMutation();

  const handleOpenAddNote = () => {
    setViewNoteContent(null);
    setIsAddNoteOpen(true);
  };

  const handleViewNote = (noteText: string) => {
    setViewNoteContent(noteText ?? "");
    setIsAddNoteOpen(true);
  };

  const handleCloseNoteModal = () => {
    setIsAddNoteOpen(false);
    setViewNoteContent(null);
  };

  const handleAddNoteSubmit = async () => {
    if (!transactionId) return;
    const note = noteDescription?.trim();
    if (!note) {
      toast.error("Please enter a note.");
      return;
    }
    try {
      await createTransactionNote({ transactionId, note }).unwrap();
      handleCloseNoteModal();
      setNoteDescription("");
      toast.success("Note added successfully");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to add note");
    }
  };

  // Fetch documents for the transaction
  const {
    data: documentsData,
    isLoading: isDocumentsLoading,
    isError: isDocumentsError,
    isFetching: isDocumentsFetching,
    isSuccess: isDocumentsSuccess,
  } = useGetDocumentsQuery(
    {
      limit: 100,
      offset: 0,
      entityType: "transaction",
      entityId: transactionId || "",
    },
    {
      skip: !transactionId,
    }
  );

  const [getDocumentById, { data: documentUrlData, isFetching: isViewDocumentLoading }] =
    useLazyGetDocumentByIdQuery();

  const handleViewDocument = (documentId: string) => {
    if (!transactionId || !documentId) return;
    setViewDocumentUrl(null);
    setIsViewDocumentOpen(true);
    getDocumentById({
      id: documentId,
      entityType: "transaction",
      entityId: transactionId,
    });
  };

  // When document URL is fetched, set it so the modal can display
  useEffect(() => {
    if (documentUrlData?.data?.url) {
      setViewDocumentUrl(documentUrlData.data.url);
    }
  }, [documentUrlData?.data?.url]);

  const closeViewDocumentModal = () => {
    setIsViewDocumentOpen(false);
    setViewDocumentUrl(null);
  };

  // Fetch notes for the transaction
  const {
    data: notesData,
    isLoading: isNotesLoading,
    isError: isNotesError,
    isFetching: isNotesFetching,
    isSuccess: isNotesSuccess,
  } = useGetTransactionNotesQuery(transactionId || "", {
    skip: !transactionId,
  });

  const {
    data: transactionHistoryData,
    isLoading: isTransactionHistoryLoading,
    isError: isTransactionHistoryError,
    isFetching: isTransactionHistoryFetching,
  } = useGetTransactionHistoryQuery(transactionId || "", {
    skip: !transactionId,
  });

  const {
    data: transactionMonitoringData,
    isLoading: isTransactionMonitoringLoading,
    isError: isTransactionMonitoringError,
    isFetching: isTransactionMonitoringFetching,
    isSuccess: isTransactionMonitoringSuccess,
  } = useGetTransactionMonitoringQuery(transactionId || "", {
    skip: !transactionId,
  });

 const mapKytTransactionToTableData = (data: any) => {
  if (!data?.kytTransaction) return [];

  const txn = data?.kytTransaction;

  return [
    {
      id: txn.id,
      score: txn.score,
      reviewAnswer: txn.review?.reviewResult?.reviewAnswer,
      reviewStatus: txn.review?.reviewStatus,
      sumsubid: txn.applicantId,
    },
  ];
};

let transactionMonitoringTableData: any = [];
 transactionMonitoringTableData = mapKytTransactionToTableData(transactionMonitoringData?.data);
  
  const [deleteDocumentMutation, { isLoading: isDeletingDocument }] = useDeleteDocumentMutation();

  const handleDeleteDocument = (documentId: string) => {
    if (!documentId) return;
    setDocumentToDelete(documentId);
    setIsDeleteDocumentModalOpen(true);
  };

  const closeDeleteDocumentModal = () => {
    setIsDeleteDocumentModalOpen(false);
    setDocumentToDelete(null);
  };

  const handleConfirmDeleteDocument = async () => {
    if (!transactionId || !documentToDelete) return;
    try {
      await deleteDocumentMutation({
        id: documentToDelete,
        entityType: "transaction",
        entityId: transactionId,
      }).unwrap();
      closeDeleteDocumentModal();
      toast.success("Document deleted successfully");
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to delete document");
    }
  };

  return {
    isAddNoteOpen,
    setIsAddNoteOpen,
    noteDescription,
    setNoteDescription,
    handleAddNoteSubmit,
    isAddingNote,
    handleOpenAddNote,
    handleViewNote,
    handleCloseNoteModal,
    viewNoteContent,
    isUploadDocumentOpen,
    setIsUploadDocumentOpen,
    uploadDocumentMethods,
    handleUploadDocumentSubmit,
    documentsTableData: documentsData?.data?.records ?? [],
    isDocumentsLoading,
    isDocumentsError,
    isDocumentsFetching,
    isDocumentsSuccess,
    isViewDocumentOpen,
    viewDocumentUrl,
    isViewDocumentLoading,
    handleViewDocument,
    closeViewDocumentModal,
    handleDeleteDocument,
    isDeleteDocumentModalOpen,
    closeDeleteDocumentModal,
    handleConfirmDeleteDocument,
    isDeletingDocument,
    notesTableData : notesData?.data ?? [],
    isNotesLoading,
    isNotesError,
    isNotesFetching,
    isNotesSuccess,
    transactionHistoryData,
    isTransactionHistoryLoading,
    isTransactionHistoryError,
    isTransactionHistoryFetching,
    transactionMonitoringTableData,
    isTransactionMonitoringLoading,
    isTransactionMonitoringError,
    isTransactionMonitoringFetching,
    isTransactionMonitoringSuccess,
  };
}
