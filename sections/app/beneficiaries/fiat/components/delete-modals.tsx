"use client";

import { CustomModal } from "@root/components";

interface DeleteModalsProps {
  isDeleteAccountModalOpen: boolean;
  onCloseDeleteAccountModal: () => void;
  onConfirmDeleteAccount: () => void;
  isDeletingAccount: boolean;
}

const DeleteModals = ({
  isDeleteAccountModalOpen,
  onCloseDeleteAccountModal,
  onConfirmDeleteAccount,
  isDeletingAccount,
}: DeleteModalsProps) => {
  return (
    <>
      {/* Delete Account Confirmation Modal */}
      <CustomModal
        open={isDeleteAccountModalOpen}
        onClose={onCloseDeleteAccountModal}
        title="Confirm Delete"
        message="Are you sure you want to delete the account of this beneficiary?"
        acceptText="Delete"
        rejectText="Cancel"
        onAccept={onConfirmDeleteAccount}
        onReject={onCloseDeleteAccountModal}
        acceptButtonProps={{
          color: "error",
        }}
        isLoading={isDeletingAccount}
        maxWidth="sm"
      />
    </>
  );
};

export default DeleteModals;

