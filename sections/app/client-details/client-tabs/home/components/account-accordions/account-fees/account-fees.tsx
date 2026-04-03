"use client";

import React, { useCallback } from "react";
import { Box } from "@mui/material";
import { Alerts } from "@root/components";
import { tabsArray } from "./account-fees.data";
import { useAccountFees } from "./use-account-fees";
import HorizontalTabs from "@root/components/tabs/horizontal-tabs";
import { AgreementOfferLetterModal } from "./agreement-offer-letter";
import OfferLetterTable from "./components/offer-letter-table";
import SwiftTab from "./Tabs/swift/swift";
import Sepa from "./Tabs/sepa/sepa";
import { FasterPayment } from "./Tabs/faster-payment";
import { ChapsIntl } from "./Tabs/chaps-intl";



const AccountFees = () => {
  const {
    activeTab,
    setActiveTab,
    handleFeeChange,
    paymentTypesData,
    enabledPaymentTypes,
    handleEnabledChange,
    offerLetterToDelete,
    handleConfirmDelete,
    isDeletingOfferLetter,
    handleViewOfferLetter,
    handleEditOfferLetter,
    handleCloseDeleteModal,
    handleDeleteOfferLetter,
    handleCreateOfferLetter,
    viewOfferLetterId,
    handleCloseAgreementModal,
    accountFeeRecommendations,
    offerLetterTotalPages,
    offerLetterCurrentPage,
    isFetchingAccountFeeRecommendations,
    offerLetterPaginationLimit,
    setOfferLetterPagination,
    registerResetEnabledCallback,
    companyId,
  } = useAccountFees();

  const handleOfferLetterPageChange = useCallback(
    (pageOrEvent: unknown, pageArg?: number) => {
      const page =
        typeof pageOrEvent === "number" ? pageOrEvent : (pageArg ?? 1);
      setOfferLetterPagination((prev) => ({
        ...prev,
        offset: Math.floor((page - 1) * prev.limit),
      }));
    },
    [setOfferLetterPagination],
  );

  return (
    <Box>
      <HorizontalTabs
        tabsArray={tabsArray}
        index={activeTab}
        onChange={(newValue) => setActiveTab(newValue)}
      >
        <SwiftTab
          data={paymentTypesData.SWIFT}
          onFeeChange={(
            section: string,
            fieldName: string,
            value: number | undefined,
          ) => handleFeeChange("SWIFT", section, fieldName, value)}
          onCreateOfferLetter={handleCreateOfferLetter}
          onEnabledChange={(enabled: boolean) =>
            handleEnabledChange("SWIFT", enabled)
          }
          enabled={enabledPaymentTypes["SWIFT"] || false}
          onRegisterResetCallback={(callback: () => void) =>
            registerResetEnabledCallback("SWIFT", callback)
          }
        />
        <Sepa
          data={paymentTypesData.SEPA}
          onFeeChange={(
            section: string,
            fieldName: string,
            value: number | undefined,
          ) => handleFeeChange("SEPA", section, fieldName, value)}
          onCreateOfferLetter={handleCreateOfferLetter}
          onEnabledChange={(enabled: boolean) =>
            handleEnabledChange("SEPA", enabled)
          }
          enabled={enabledPaymentTypes["SEPA"] || false}
          onRegisterResetCallback={(callback: () => void) =>
            registerResetEnabledCallback("SEPA", callback)
          }
        />
        <FasterPayment
          data={paymentTypesData["Faster Payments"]}
          onFeeChange={(
            section: string,
            fieldName: string,
            value: number | undefined,
          ) => handleFeeChange("Faster Payments", section, fieldName, value)}
          onCreateOfferLetter={handleCreateOfferLetter}
          onEnabledChange={(enabled: boolean) =>
            handleEnabledChange("Faster Payments", enabled)
          }
          enabled={enabledPaymentTypes["Faster Payments"] || false}
          onRegisterResetCallback={(callback: () => void) =>
            registerResetEnabledCallback("Faster Payments", callback)
          }
        />
        <ChapsIntl
          data={paymentTypesData["CHAPS Intl"]}
          onFeeChange={(
            section: string,
            fieldName: string,
            value: number | undefined,
          ) => handleFeeChange("CHAPS Intl", section, fieldName, value)}
          onCreateOfferLetter={handleCreateOfferLetter}
          onEnabledChange={(enabled: boolean) =>
            handleEnabledChange("CHAPS Intl", enabled)
          }
          enabled={enabledPaymentTypes["CHAPS Intl"] || false}
          onRegisterResetCallback={(callback: () => void) =>
            registerResetEnabledCallback("CHAPS Intl", callback)
          }
        />
      </HorizontalTabs>

      <OfferLetterTable
        accountFeeRecommendations={accountFeeRecommendations}
        totalPages={offerLetterTotalPages}
        currentPage={offerLetterCurrentPage}
        onPageChange={handleOfferLetterPageChange}
        paginationLimit={offerLetterPaginationLimit}
        setPage={setOfferLetterPagination}
        isFetching={isFetchingAccountFeeRecommendations}
        onView={handleViewOfferLetter}
        onEdit={handleEditOfferLetter}
        onDelete={handleDeleteOfferLetter}
      />

      {viewOfferLetterId && (
        <AgreementOfferLetterModal
          open={!!viewOfferLetterId}
          onClose={handleCloseAgreementModal}
          offerLetterId={viewOfferLetterId ?? undefined}
          companyId={companyId ?? undefined}
        />
      )}

      {offerLetterToDelete && (
        <Alerts
          open={!!offerLetterToDelete}
          onClose={handleCloseDeleteModal}
          type="delete"
          title="Delete Offer Letter"
          message="Are you sure you want to delete this offer letter? This action cannot be undone."
          acceptText="Delete"
          rejectText="Cancel"
          onAccept={handleConfirmDelete}
          onReject={handleCloseDeleteModal}
          isLoading={isDeletingOfferLetter}
          acceptButtonProps={{ color: "error" }}
        />
      )}
    </Box>
  );
};

export default AccountFees;
