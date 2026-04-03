"use client";
import { CustomModal } from "@root/components";

interface DeleteDocumentsModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

const DeleteDocumentsModal = ({
  open,
  onClose,
  onConfirm,
  isDeleting,
}: DeleteDocumentsModalProps) => {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Delete Document"
      message="Are you sure you want to delete this document? This action cannot be undone."
      acceptText="Delete"
      rejectText="Cancel"
      onAccept={onConfirm}
      onReject={onClose}
      acceptButtonProps={{
        color: "error",
        disabled: isDeleting,
      }}
      maxWidth="sm"
    />
  );
};

export default DeleteDocumentsModal;

