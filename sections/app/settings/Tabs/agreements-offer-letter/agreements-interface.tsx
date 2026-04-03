export interface AgreementOfferLetterItem {
    id: string;
    createdAt: string;
    status: "Unsigned" | "Signed";
    signedAt: string;
    signatureInfo?: {
        status: string;
        ipAddress: string;
        ipLocation: string;
        deviceId: string;
        signedDateTime: string;
    };
}

export interface AgreementContentProps {
    agreementDate: string;
    username: string;
    address: string;
    signatureInfo?: {
        status: string;
        ipAddress: string;
        ipLocation: string;
        deviceId: string;
        signedDateTime: string;
    };
}

export interface AgreementViewModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit?: () => void;
    agreement?: AgreementOfferLetterItem | null;
    agreementDate?: string;
    customerName?: string;
    customerAddress?: string;
    mode?: "view" | "action";
    signatureInfo?: {
        status: string;
        ipAddress: string;
        ipLocation: string;
        deviceId: string;
        signedDateTime: string;
    };
    id: string;
    username: string;
    address: string;
}
