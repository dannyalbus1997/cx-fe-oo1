"use client";

import { useGetAgreementAndOfferLetterQuery } from "@root/services/app/settings/agreement-and-offer-letter/agreement-and-offer-letter-api";
import type { RootState } from "@root/store";
import { useSelector } from "@root/store";
import { useState } from "react";
import type { AgreementOfferLetterItem } from "./agreements-interface";

export function useAgreementsOfferLetter() {
  const user = useSelector((state: RootState) => state.auth.user);
  const companyId = user?.companyId ?? (user as any)?.company?.id ?? "";
  const username = user?.firstName + " " + user?.lastName;
  const address =
    user?.addressInformation?.addressOne ||
    user?.addressInformation?.addressTwo ||
    user?.addressInformation?.city ||
    user?.addressInformation?.state ||
    user?.addressInformation?.zipCode
      ? [
          user?.addressInformation?.addressOne,
          user?.addressInformation?.addressTwo,
          user?.addressInformation?.city,
          user?.addressInformation?.state,
          user?.addressInformation?.zipCode,
        ]
          .filter(Boolean)
          .join(" ")
      : "N/A";

  const [searchQuery, setSearchQuery] = useState("");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedAgreement, setSelectedAgreement] =
    useState<AgreementOfferLetterItem | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "action">("view");
  const [params, setParams] = useState({
    limit: 10,
    offset: 0,
  });

  const { data: agreementAndOfferLetterData } =
    useGetAgreementAndOfferLetterQuery({
      limit: params.limit,
      offset: params.offset,
      search: searchQuery,
      companyId: companyId,
      status: ["Signed", "Unsigned"],
    });

  // const filteredData = useMemo(() => {
  //   if (!searchQuery.trim()) return agreementAndOfferLetterData?.records || [];
  //   const q = searchQuery.toLowerCase();
  //   return agreementAndOfferLetterData?.records?.filter(
  //     (row: any) =>
  //       row.createdAt.toLowerCase().includes(q) ||
  //       row.status.toLowerCase().includes(q) ||
  //       row.signedAt.toLowerCase().includes(q),
  //   );
  // }, [searchQuery]);

  const openViewModal = (
    row: AgreementOfferLetterItem,
    mode: "view" | "action",
  ) => {
    setSelectedAgreement(row);
    setModalMode(mode);
    setViewModalOpen(true);
  };

  const closeViewModal = () => {
    setViewModalOpen(false);
    setSelectedAgreement(null);
  };

  const handleEdit = (row: AgreementOfferLetterItem) => {
    openViewModal(row, "action");
  };

  const handleView = (row: AgreementOfferLetterItem) => {
    openViewModal(row, "view");
  };

  const handleSubmitAgreement = () => { };

  return {
    searchQuery,
    setSearchQuery,
    tableData: agreementAndOfferLetterData?.data?.records || [],
    handleEdit,
    handleView,
    viewModalOpen,
    closeViewModal,
    selectedAgreement,
    handleSubmitAgreement,
    modalMode,
    username,
    address,
  };
}
