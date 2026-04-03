"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import type { CosmonyXDocumentData } from "../verification.interface";
import {
  useGetDocumentsQuery,
  useUpdateDocumentMutation,
  useUploadDocumentMutation,
  useLazyViewDocumentQuery,
} from "@root/services/profile-api";
import { GLOBAL_BASE_IMAGE_URL } from "@root/utils";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { PAGINATION } from "@shared/utils";

const useCosmonyxDocuments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [viewDocumentModalOpen, setViewDocumentModalOpen] = useState(false);
  const [changeStatusModalOpen, setChangeStatusModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<CosmonyXDocumentData | null>(null);
  const [documentViewUrl, setDocumentViewUrl] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const companyId = searchParams.get("clientId") || undefined;

  const changeStatusMethods = useForm({
    defaultValues: {
      status: "",
      reason: "",
    },
  });

  const modalMethods = useForm<{ document: File | null }>({
    defaultValues: {
      document: null,
    },
  });

  const [updateDocument, { isLoading: isUpdatingDocument }] =
    useUpdateDocumentMutation();
  const [
    viewDocument,
    { isLoading: isViewDocumentLoading, isError: isViewDocumentError },
  ] = useLazyViewDocumentQuery();

  const limit = PAGINATION.PAGE_LIMIT;
  const offset = (currentPage - 1) * limit;

  const {
    data: apiResponse,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    refetch,
  } = useGetDocumentsQuery({
    limit,
    offset,
    search: searchValue.trim() || undefined,
    entityType: "company",
    entityId: companyId,
  });

  const handleViewDocument = (document: CosmonyXDocumentData) => {
    setSelectedDocument(document);
    setViewDocumentModalOpen(true);
  };

  const handleCloseViewDocument = () => {
    setViewDocumentModalOpen(false);
    setSelectedDocument(null);
    setDocumentViewUrl(null);
  };

  // Fetch view URL when modal opens with a selected document
  useEffect(() => {
    if (
      viewDocumentModalOpen &&
      selectedDocument?.id &&
      companyId
    ) {
      setDocumentViewUrl(null);
      viewDocument({
        documentId: selectedDocument.id,
        entityType: "company",
        entityId: companyId,
      })
        .unwrap()
        .then((response: any) => {
          let url = response?.url ?? response?.data?.url ?? null;
          if (url && !url.startsWith("http://") && !url.startsWith("https://")) {
            const base = (GLOBAL_BASE_IMAGE_URL ?? "").replace(/\/$/, "");
            const path = url.replace(/^\//, "");
            url = base ? `${base}/${path}` : url;
          }
          setDocumentViewUrl(url);
        })
        .catch(() => setDocumentViewUrl(null));
    } else if (!viewDocumentModalOpen) {
      setDocumentViewUrl(null);
    }
  }, [viewDocumentModalOpen, selectedDocument?.id, companyId, viewDocument]);

  const handleEditDocument = (document: CosmonyXDocumentData) => {
    setSelectedDocument(document);
    changeStatusMethods.reset({
      status: document.status,
      reason: (document as any).reason ?? "",
    });
    setChangeStatusModalOpen(true);
  };

  const handleCloseChangeStatus = () => {
    setChangeStatusModalOpen(false);
    setSelectedDocument(null);
    changeStatusMethods.reset();
  };

  const mapStatusForApi = (status: string): string => {
    if (!status) return status;
    const normalized = status.toLowerCase();

    if (["pending", "approved", "rejected", "expired"].includes(normalized)) {
      return normalized;
    }

    switch (status) {
      case "Approved":
        return "approved";
      case "Rejected":
        return "rejected";
      case "Pending":
        return "pending";
      case "Expired":
        return "expired";
      default:
        return normalized;
    }
  };

  const handleConfirmStatusChange = async () => {
    const formData = changeStatusMethods.getValues();
    const apiStatus = mapStatusForApi(formData.status);

    if (!selectedDocument?.id) {
      toast.error("Document ID not found");
      handleCloseChangeStatus();
      return;
    }

    try {
      await updateDocument({
        id: selectedDocument.id,
        data: {
          status: apiStatus,
          reason: formData.reason,
        },
        companyId: companyId,
      }).unwrap();

      toast.success("Document status updated successfully");
      refetch(); // Refetch documents list to show updated status
      handleCloseChangeStatus();
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ??
        error?.message ??
        "Failed to update document status";
      toast.error(errorMessage);
    }
  };

  const COSMONYX_DOCUMENTS_DATA = apiResponse?.data?.records ?? [];
  const totalPages = apiResponse?.data?.meta?.pages || 1;

  const filteredCosmonyxDocuments = COSMONYX_DOCUMENTS_DATA.filter(
    (doc: any) => {
      const search = searchValue.toLowerCase();
      const name = doc?.docName?.toLowerCase?.() ?? "";
      const type = doc?.docType?.toLowerCase?.() ?? "";

      return name.includes(search) || type.includes(search);
    }
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadDocument] = useUploadDocumentMutation();

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    modalMethods.reset();
  };

  const handleSubmitDocuments = async () => {
    const formData = modalMethods.getValues();
    const file = formData.document;

    if (!file) {
      toast.error("No file selected");
      return;
    }

    if (!companyId) {
      toast.error("Company ID is required to upload document");
      return;
    }

    try {
      const uploadFormData = new FormData();
      uploadFormData.append("files", file);
      uploadFormData.append("fileName", file.name);
      uploadFormData.append("documentType", file.type || "");

      await uploadDocument({
        formData: uploadFormData,
        entityType: "company",
        entityId: companyId,
      }).unwrap();
      toast.success("Document uploaded successfully");
      handleCloseModal();
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message ?? error?.message ?? "Document upload failed");
    }
  };

  return {
    currentPage,
    totalPages,
    searchValue,
    setSearchValue: handleSearchChange,
    viewDocumentModalOpen,
    changeStatusModalOpen,
    selectedDocument,
    documentViewUrl,
    isViewDocumentLoading,
    isViewDocumentError,
    changeStatusMethods,
    handleViewDocument,
    handleCloseViewDocument,
    handleEditDocument,
    handleCloseChangeStatus,
    handleConfirmStatusChange,
    handlePageChange,
    filteredCosmonyxDocuments,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    isUpdatingDocument,
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleSubmitDocuments,
    modalMethods,
  };
};

export default useCosmonyxDocuments;
