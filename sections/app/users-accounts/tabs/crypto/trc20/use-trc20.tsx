'use client';
import { useState } from "react";
import type { Erc20TableRow } from "./trc20.data";

export interface TransactionDetailsModalState {
  selectedRow: Erc20TableRow | null;
}



const UserTrc20 = () => {
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [transactionDetailsModal, setTransactionDetailsModal] =
    useState<TransactionDetailsModalState>({ selectedRow: null });



  const handleMakePayment = () => {
    // TODO: open make payment flow
  };

  const handleOpenFilterDrawer = (): void => {
    setIsFilterDrawerOpen(true);
  };
  const handleCloseFilterDrawer = (): void => {
    setIsFilterDrawerOpen(false);
  };

  const handleOpenTransactionDetails = (params: { row: Erc20TableRow }): void => {
    setTransactionDetailsModal({ selectedRow: params.row });
  };

  const handleCloseTransactionDetails = (): void => {
    setTransactionDetailsModal({ selectedRow: null });
  };
  return {
    isFilterDrawerOpen,
    handleMakePayment,
    handleOpenFilterDrawer,
    handleCloseFilterDrawer,
    isTransactionDetailsOpen: transactionDetailsModal.selectedRow !== null,
    selectedTransactionRow: transactionDetailsModal.selectedRow,
    handleOpenTransactionDetails,
    handleCloseTransactionDetails,
  };
}

export default UserTrc20
