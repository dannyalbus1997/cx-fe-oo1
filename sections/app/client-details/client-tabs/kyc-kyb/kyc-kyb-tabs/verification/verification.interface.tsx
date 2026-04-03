export interface DocumentData {
  id: string;
  idDocDef: {
    idDocType: string;
    idDocName: string;
  };
  documentName: string;
  documentNumber: string;
  issueDate?: string;
  expiryDate: string;
  externalComment?: string;
  status: "Approved" | "Rejected";
}

export interface OtherDocumentData {
  id: string;
  documentType: string;
  documentName: string;
  documentNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  externalComment?: string;
  updatedAt: string;
  status: "Approved" | "Rejected";
}

export interface CosmonyXDocumentData {
  id: string;
  documentType: string;
  originalName: string;
  status: "Approved" | "Rejected";
}
