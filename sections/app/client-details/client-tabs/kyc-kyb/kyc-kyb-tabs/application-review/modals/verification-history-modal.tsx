"use client";

import React from "react";
import { CustomModal, CustomTable } from "@root/components";
import {
  verificationHistoryColumns,
  verificationHistoryData,
} from "../data/application-review.data";

interface VerificationHistoryModalProps {
  open: boolean;
  onClose: () => void;
  isLoading?: boolean;
  isError?: boolean;
  isSuccess?: boolean;
  isFetching?: boolean;
}

const VerificationHistoryModal: React.FC<VerificationHistoryModalProps> = ({
  open,
  onClose,
  isLoading = false,
  isError = false,
  isSuccess = true,
  isFetching = false,
}) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Verification History"
      hideAcceptBtn={true}
      hideCancelBtn={true}
      maxWidth="md"
    >
      <CustomTable
        columns={verificationHistoryColumns}
        data={verificationHistoryData}
        isLoading={isLoading}
        isError={isError}
        isSuccess={isSuccess}
        isFetching={isFetching}
        isPagination={false}
      />
    </CustomModal>
  );
};

export default VerificationHistoryModal;
