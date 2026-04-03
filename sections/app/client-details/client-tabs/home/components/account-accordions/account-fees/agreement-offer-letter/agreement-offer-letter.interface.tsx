export interface AgreementOfferLetterModalProps {
  open: boolean;
  onClose: () => void;
  offerLetterId?: string | null;
  companyId?: string | null;
  agreementContext?: {
    date?: string;
    companyName?: string;
    customerName?: string;
    customerAddress?: string;
  };

}
