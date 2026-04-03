"use client";

import { useState, useMemo } from "react";
import { PAGINATION } from "@shared/utils";
import { useGetApplicantDocumentsQuery, useGetApplicantDocumentPreviewQuery } from "@root/services/sumsub-api/sumsub-api";
import { useGetCompanyByIdQuery } from "@root/services/app/accounts-api/accounts-api";
import { useSearchParams } from "next/navigation";

const useOtherDocuments = (inspectionId: string) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [viewDocumentModalOpen, setViewDocumentModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);

  const searchParams = useSearchParams();
  const clientId = searchParams.get('clientId');
  
  const { data: companyDetails, } = useGetCompanyByIdQuery(clientId as string);

  const applicantId = companyDetails?.data?.primaryUser?.sumsubApplicantId;

  const skip = !applicantId;
  const applicantDocumentsQuery = useGetApplicantDocumentsQuery(applicantId as string, { skip });
  const { data: applicantDocuments, isLoading } = applicantDocumentsQuery;

  const allOtherDocuments =
    applicantDocuments?.data?.items?.filter(
      (item: any) => item.idDocDef?.idDocType !== "COMPANY_DOC"
    ) || [];

  const handleViewDocument = (document: any) => {
    setSelectedDocument(document);
    setViewDocumentModalOpen(true);
  };

  const handleCloseViewDocument = () => {
    setViewDocumentModalOpen(false);
    setSelectedDocument(null);
  };

  const filteredOtherDocuments = allOtherDocuments.filter((doc: any) => {
    const search = searchValue.toLowerCase();
    const name = doc?.fileMetadata?.fileName?.toLowerCase?.() ?? "";
    const type = doc?.fileMetadata?.fileType?.toLowerCase?.() ?? "";
    return name.includes(search) || type.includes(search);
  });

  const limit = PAGINATION.PAGE_LIMIT;
  const totalPages = Math.ceil(filteredOtherDocuments.length / limit) || 1;

  // Client-side pagination
  const paginatedOtherDocuments = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    return filteredOtherDocuments.slice(startIndex, endIndex);
  }, [filteredOtherDocuments, currentPage, limit]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1); // Reset to first page when search changes
  };

  const { data: documentPreview, isLoading: isDocumentPreviewLoading } =
    useGetApplicantDocumentPreviewQuery(
      {
        inspectionId,
        previewId: selectedDocument?.previewId,
      },
      {
        skip: !inspectionId || !selectedDocument?.previewId,
      }
    );

  return {
    currentPage,
    totalPages,
    searchValue,
    setSearchValue: handleSearchChange,
    viewDocumentModalOpen,
    selectedDocument,
    handleViewDocument,
    handleCloseViewDocument,
    handlePageChange,
    otherDocuments: paginatedOtherDocuments,
    isLoading,
    documentPreview,
    isDocumentPreviewLoading,
  };
};

export default useOtherDocuments;