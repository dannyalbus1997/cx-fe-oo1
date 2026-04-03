export interface ViewDocumentPayload {
  documentUrl?: string | null;
  documentName?: string | null;
}

export interface UploadDocumentModalProps {
  open: boolean;
  onClose: () => void;
  /** Optional transaction id for when API is integrated */
  transactionId?: string | null;
  /** When set, modal opens in view-only mode showing document preview (no upload UI) */
  mode?: "upload" | "view";
  viewDocument?: ViewDocumentPayload | null;
}
