"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  useGetDocumentsQuery,
  useUploadDocumentMutation,
  useDeleteDocumentMutation,
} from "@root/services/profile-api";
import { useSelector } from "@root/store";
import type { RootState } from "@root/store";
import toast from "react-hot-toast";
import { DOCUMENT_STATUS } from "./documents-list.data";

const useDocumentsList = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const companyId = user?.companyId ?? (user as any)?.company?.id ?? "";
  const [searchBy, setSearchBy] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const limit = 10; // Items per page

  // Convert page to offset (offset = (page - 1) * limit)
  const offset = useMemo(() => (currentPage - 1) * limit, [currentPage, limit]);

  // Build query parameters - GET /documents requires entityType * (company | transaction | case), entityId *
  const queryParams = useMemo(() => {
    const params: {
      limit: number;
      offset: number;
      entityType: string;
      entityId: string;
      search?: string;
    } = {
      limit,
      offset,
      entityType: "company",
      entityId: companyId,
    };

    const trimmedSearch = searchBy.trim();
    if (trimmedSearch) {
      params.search = trimmedSearch;
    }

    return { ...params };
  }, [limit, offset, searchBy, companyId]);

  const {
    data: apiResponse,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    refetch,
  } = useGetDocumentsQuery(queryParams, { skip: !companyId });

  // Calculate totalPages from meta
  const totalPages = useMemo(() => {
    // Check both possible field names (pages or totalPages)
    if (apiResponse?.data?.meta?.pages) {
      return apiResponse.data.meta.pages;
    }
    if (apiResponse?.data?.meta?.totalPages) {
      return apiResponse.data.meta.totalPages;
    }
    return 1;
  }, [apiResponse?.data?.meta?.pages, apiResponse?.data?.meta?.totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  
  const handleSortByChange = () => { 
  };

  const handleSearchChange = (value: string) => {
    setSearchBy(value);
    setCurrentPage(1); // Reset to first page when search changes
  };

  const [uploadDocument, { isLoading: isUploading }] =
    useUploadDocumentMutation();

  const [deleteDocument, { isLoading: isDeleting }] =
    useDeleteDocumentMutation();

  /** ✅ MAP API → TABLE FORMAT (API returns originalName, filename, documentType, url) */
  const documentsData = useMemo(() => {
    const records = apiResponse?.data?.records ?? [];

    return records.map((item: any) => ({
      id: item.id,
      documentName: item.originalName ?? item.filename ?? item.docName ?? "",
      documentType: (item.documentType ?? item.docType)?.toUpperCase() ?? "",
      status:
        item.status === "pending"
          ? DOCUMENT_STATUS.PENDING
          : item.status === "approved"
          ? DOCUMENT_STATUS.APPROVED
          : DOCUMENT_STATUS.REJECTED,
      reason: item.reason ?? "-",
      docUrl: item.url ?? item.docUrl,
    }));
  }, [apiResponse]);

  const modalMethods = useForm({
    defaultValues: {
      document: null,
    },
  });

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    modalMethods.reset();
  };

  const handleSubmitDocuments = async () => {
    const formData = modalMethods.getValues();
    const file = formData.document;

    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }

    if (!companyId) {
      toast.error("Company context not found");
      return;
    }

    try {
      const uploadFormData = new FormData();
      uploadFormData.append("files", file);

      await uploadDocument({
        formData: uploadFormData,
        entityType: "company",
        entityId: companyId,
      }).unwrap();
      toast.success("Document uploaded successfully");
      handleCloseModal();
      refetch();
    } catch (err: any) {
      toast.error(
        err?.data?.message ?? err?.message ?? "Failed to upload document"
      );
    }
  };

  const handleOpenDeleteModal = (documentId: string) => {
    setDocumentToDelete(documentId);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDocumentToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!documentToDelete) return;

    try {
      await deleteDocument(documentToDelete).unwrap();
      toast.success("Document deleted successfully");
      handleCloseDeleteModal();
      refetch();
    } catch (err: any) {
      toast.error(
        err?.data?.message ?? err?.message ?? "Failed to delete document"
      );
    }
  };

  const handleViewDocument = (document: any) => {
    setSelectedDocument(document);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedDocument(null);
  };

  return {
    searchBy,
    setSearchBy: handleSearchChange,
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleSubmitDocuments,
    modalMethods,
    documentsData, // ✅ ARRAY
    isLoading,
    isError,
    isSuccess,
    isFetching,
    isUploading,
    currentPage,
    totalPages,
    isDeleteModalOpen,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete,
    isDeleting,
    isViewModalOpen,
    selectedDocument,
    handleViewDocument,
    handleCloseViewModal,
    documentEntityType: "company",
    documentEntityId: companyId,
    refetch,
    handlePageChange,
    handleSortByChange,
  };
};

export default useDocumentsList;
