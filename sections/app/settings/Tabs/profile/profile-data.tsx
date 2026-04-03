import { CheckIcon } from "@root/components/icons";

export enum SumsubVerificationStatus {
  CREATED = 'created', // init || reset
  UNDER_REVIEW = 'under_review', // pending || onHold
  APPROVED = 'approved', // completed
  REJECTED = 'rejected', // final
  TIMEOUT = 'timeout', // timeout
  // ACTION_REQUIRED = 'action_required_user', // awaitingUser kyc/kyb user || retry
  // ACTION_REQUIRED_ADMIN = 'action_required_admin', // onHold by admin or sumsub
  ACTION_REQUIRED = 'action_required', // awaitingUser kyc/kyb user || retry
  ON_HOLD = 'onHold', // onHold by admin or sumsub
  DOCUMENT_REQUESTED = 'document_requested', // document Requested by Admin for manual verification
  RESET_VERIFICATION = 'reset_verification', // reset verification requested by admin
}

export enum CompanyComplianceStatus {
  NOT_STARTED = 'Not Started',
  SCREENING = 'Screening',
  APPROVED = 'Approved',
  AWAITING_CUSTOMER_RESPONSE = 'Awaiting Customer Response',
}

export type VerificationStatus =
  "Documents Required" // documents_required
  | "Not Started" // created
  | "Under Review" // under_review
  | "Approved" // approved
  | "Rejected" // rejected
  | "Reverification Required" //reset_verification
  | "Action Required" // action_required_user
  | "On Hold" // Action Required by Admin


export interface ProfileData {
  cid: string;
  fullName: string;
  email: string;
  phone: string | null;
  company: {
    name: string;
    address: string;
    complianceStatus: CompanyComplianceStatus;
  };
  status: string;
  profileImage: string;
  verificationStatus: VerificationStatus;
  sumsubVerificationStatus: SumsubVerificationStatus;
  documentRequestReason?: string | null;
  reason?: {
    note: string;
  } | null;
}

export const INITIAL_PROFILE: ProfileData = {
  cid: "F6021",
  fullName: "Rainer Yaeger",
  email: "developer@syncomuae.com",
  phone: "+44 312 213 4652",
  company: {
    name: "Test ABC Ltd Corporations",
    address: "63 Iffley Road, Bristol.",
    complianceStatus: CompanyComplianceStatus.NOT_STARTED,
  },
  status: "Active",
  profileImage: "",
  verificationStatus: "Documents Required",
  sumsubVerificationStatus: SumsubVerificationStatus.CREATED,
  documentRequestReason: null,
};

export const verificationConfig: Record<string, any> = {
  "Documents Required": {
    chipType: "error",
    chipLabel: "Documents Required",
    buttonText: "Start Verification",
    buttonType: "error",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: false,
    showMessage: true,
    messageTitle: "Documents Required",
    messageDescription: "Admin required documents detail will be shown here.",
    showDocumentsList: false,
    tooltipTitle: true,
  },
  "Not Started": {
    chipType: "warning",
    chipLabel: "Not Started",
    buttonText: "Start Verification",
    buttonType: "warning",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: true,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
  "Under Review": {
    chipType: "warning",
    chipLabel: "Under Review",
    buttonText: "Restart Verification",
    buttonType: "info",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: true,
    disabled: true,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
  "Approved": {
    chipType: "success",
    chipLabel: "Approved",
    buttonText: "",
    buttonType: "success",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: false,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: false,
    tooltipTitle: true,
  },
  "Reverification Required": {
    chipType: "error",
    chipLabel: "Reverification Required",
    buttonText: "Restart Verification",
    buttonType: "error",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: true,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
  "Rejected": {
    chipType: "error",
    chipLabel: "Rejected",
    buttonText: "Restart Verification",
    buttonType: "error",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: false,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
  "Action Required": {
    chipType: "error",
    chipLabel: "Action Required",
    buttonText: "Start Verification",
    buttonType: "warning",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: true,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
  "On Hold": {
    chipType: "warning",
    chipLabel: "On Hold",
    buttonText: "",
    buttonType: "warning",
    buttonIcon: <CheckIcon iconColor="#fff" width="20px" height="20px" />,
    showButton: false,
    showMessage: false,
    messageTitle: "",
    messageDescription: "",
    showDocumentsList: true,
    tooltipTitle: true,
  },
};

export const getComplianceChipStatus = (status: string | undefined): any => {
  const normalizedStatus = status?.toLowerCase();
  switch (normalizedStatus) {
    case 'approved':
      return 'success';
    case 'screening':
      return 'info';
    case 'awaiting customer response':
      return 'warning';
    case 'not started':
      return 'warning';
    default:
      return 'default';
  }
};

export const mapSumsubStatusToVerificationStatus = (
  backendStatus: string | null | undefined
): VerificationStatus => {
  if (!backendStatus) {
    // return "Documents Required";
    return "Not Started";
  }

  const normalizedStatus = backendStatus.toLowerCase();

  switch (normalizedStatus) {
    case SumsubVerificationStatus.CREATED:
      return "Not Started";
    case SumsubVerificationStatus.UNDER_REVIEW:
      return "Under Review";
    case SumsubVerificationStatus.APPROVED:
      return "Approved";
    case SumsubVerificationStatus.REJECTED:
      return "Rejected";
      case SumsubVerificationStatus.RESET_VERIFICATION:
      return "Reverification Required";
    case SumsubVerificationStatus.ACTION_REQUIRED:
      return "Action Required";
    case SumsubVerificationStatus.DOCUMENT_REQUESTED:
      return "Documents Required";
    case SumsubVerificationStatus.ON_HOLD:
    default:
      // return "Documents Required";
      return "Not Started";
  }
};