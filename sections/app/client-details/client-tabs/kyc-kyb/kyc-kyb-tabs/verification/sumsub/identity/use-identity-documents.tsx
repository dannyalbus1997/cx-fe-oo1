"use client";
import { useState, useMemo } from "react";
import { useGetApplicantDocumentsQuery } from "@root/services/sumsub-api/sumsub-api";
import { PAGINATION } from "@shared/utils";
import { useSearchParams } from "next/navigation";
import { useGetCompanyByIdQuery } from "@root/services/app/accounts-api/accounts-api";

const useIdentityDocuments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewDocumentModalOpen, setViewDocumentModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);

  const searchParams = useSearchParams();
  const clientId = searchParams.get('clientId');
  const { data: companyDetails, } = useGetCompanyByIdQuery(clientId as string);
  const applicantId = companyDetails?.data?.primaryUser?.sumsubApplicantId;

  const skip = !applicantId;
  
  const applicantDocumentsQuery = useGetApplicantDocumentsQuery(applicantId as string, { skip });
  const { data: applicantDocuments, isLoading } = applicantDocumentsQuery;

  const allIdentityDocuments = useMemo(
    () =>
      applicantDocuments?.data?.items.filter(
        (item: any) => item.idDocDef?.idDocType === "COMPANY_DOC"
      ) || [],
    [applicantDocuments]
  );

  const limit = PAGINATION.PAGE_LIMIT;
  const totalPages = Math.ceil(allIdentityDocuments.length / limit) || 1;

  // Client-side pagination
  const identityDocuments = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    return allIdentityDocuments.slice(startIndex, endIndex);
  }, [allIdentityDocuments, currentPage, limit]);

  const handleViewIdentityDocument = (document: any) => {
    setSelectedDocument(document);
    setViewDocumentModalOpen(true);
  };

  const handleCloseViewDocument = () => {
    setViewDocumentModalOpen(false);
    setSelectedDocument(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    currentPage,
    totalPages,
    viewDocumentModalOpen,
    selectedDocument,
    handleViewIdentityDocument,
    handleCloseViewDocument,
    handlePageChange,
    identityDocuments,
    isLoading,
  };
};

export default useIdentityDocuments;
