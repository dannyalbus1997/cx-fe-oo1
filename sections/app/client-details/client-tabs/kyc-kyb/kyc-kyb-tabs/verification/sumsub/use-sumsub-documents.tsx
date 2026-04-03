"use client";
import { useState, useMemo } from "react";
import { useGetApplicantDataQuery } from "@root/services/sumsub-api/sumsub-api";
import { useSearchParams } from "next/navigation";
import { useGetCompanyByIdQuery } from "@root/services/app/accounts-api/accounts-api";

const useSumsubDocuments = () => {
  const [selectedDocumentTab, setSelectedDocumentTab] = useState<
    "identity" | "other"
  >("identity");

  const searchParams = useSearchParams();
  const clientId = searchParams.get("clientId");

  const { data: companyDetails } = useGetCompanyByIdQuery(clientId as string);

  const applicantId = companyDetails?.data?.primaryUser?.sumsubApplicantId;

  const { data: applicantData } = useGetApplicantDataQuery(
    applicantId as string,
    { skip: !applicantId },
  );
  const inspectionId = applicantData?.data?.inspectionId;

  const tabsArray = [
    { name: "Identity Documents" },
    { name: "Other Documents" },
  ];

  // Map indices to string values
  const indexToTabMap: Record<number, "identity" | "other"> = {
    0: "identity",
    1: "other",
  };

  const currentIndex = useMemo(
    () =>
      ({
        identity: 0,
        other: 1,
      }[selectedDocumentTab] ?? 0),
    [selectedDocumentTab],
  );

  const handleTabChange = (index: number) => {
    const tabValue = indexToTabMap[index];
    if (tabValue) {
      setSelectedDocumentTab(tabValue);
    }
  };

  return {
    selectedDocumentTab,
    setSelectedDocumentTab,
    tabsArray,
    currentIndex,
    handleTabChange,
    inspectionId,
  };
};

export default useSumsubDocuments;
