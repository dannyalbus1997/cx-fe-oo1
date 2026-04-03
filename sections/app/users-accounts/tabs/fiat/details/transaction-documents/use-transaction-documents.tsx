"use client";
import { useState } from "react";
import { useGetDocumentsQuery, useDeleteDocumentMutation } from "@root/services/app/documents/documents-api";
import { PAGINATION } from "@root/utils/constants";
import { useSearchParams } from "next/navigation";

const useTransactionDocuments = () => {
    const searchParams = useSearchParams();
    const transactionId = searchParams.get("transactionId");
    const [isDeleteDocumentModal, setIsDeleteDocumentModal] = useState(false);
    const [isAddDocumentOpenModal, setIsAddDocumentOpenModal] = useState(false);
    const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);

    const {
        data: documents,
        isFetching,
        isLoading,
        isSuccess,
        isError,
        refetch,
    } = useGetDocumentsQuery({
        limit: PAGINATION?.PAGE_LIMIT,
        offset: PAGINATION?.CURRENT_PAGE,
        entityType: "transaction",
        entityId: transactionId as string,
    });

    const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

    const handleOpenDeleteModal = (documentId: string) => {
        setSelectedDocumentId(documentId);
        setIsDeleteDocumentModal(true);
    };

    const handleCloseDeleteModal = () => {
        setIsDeleteDocumentModal(false);
        setSelectedDocumentId(null);
    };

    const handleConfirmDelete = async () => {
        if (!selectedDocumentId || !transactionId) return;

        try {
            await deleteDocument({
                id: selectedDocumentId,
                entityType: "transaction",
                entityId: transactionId,
            })?.unwrap();
            handleCloseDeleteModal();
            refetch();
        } catch {
            // Handle error - delete failed
        }
    };

    return {
        setIsAddDocumentOpenModal,
        setIsDeleteDocumentModal,
        isAddDocumentOpenModal,
        handleCloseDeleteModal,
        isDeleteDocumentModal,
        handleOpenDeleteModal,
        handleConfirmDelete,
        isFetching,
        isDeleting,
        documents,
        isSuccess,
        isLoading,
        isError,
        refetch,
    };
}

export default useTransactionDocuments