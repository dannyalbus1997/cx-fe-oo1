"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { CryptoDocumentRow } from "./transaction-details.data";

const useTransactionDetails = () => {
    const searchParams = useSearchParams();
    const transactionId = searchParams.get("id") ?? "SW436061";
    const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);
    const [viewDocument, setViewDocument] = useState<CryptoDocumentRow | null>(null);
    const [documentToDeleteId, setDocumentToDeleteId] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleViewDocument = (document: CryptoDocumentRow) => {
        setViewDocument(document);
        setIsDocumentModalOpen(true);
    };

    const handleCloseDocumentModal = () => {
        setIsDocumentModalOpen(false);
        setViewDocument(null);
    };

    const handleOpenDeleteModal = (id: string) => {
        setDocumentToDeleteId(id);
    };

    const handleCloseDeleteModal = () => {
        setDocumentToDeleteId(null);
    };

    const handleConfirmDelete = async () => {
        if (!documentToDeleteId) return;
        setIsDeleting(true);
        try {
            // TODO: integrate with delete document API when ready
            await new Promise((r) => setTimeout(r, 500));
            handleCloseDeleteModal();
        } finally {
            setIsDeleting(false);
        }
    };

    return {
        transactionId,
        isDocumentModalOpen,
        viewDocument,
        documentToDeleteId,
        isDeleting,
        setViewDocument,
        setIsDocumentModalOpen,
        handleViewDocument,
        handleCloseDocumentModal,
        handleOpenDeleteModal,
        handleCloseDeleteModal,
        handleConfirmDelete,
    };
};

export default useTransactionDetails;
