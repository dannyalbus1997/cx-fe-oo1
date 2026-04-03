import { ChipStatus } from '@root/components';
import * as Yup from 'yup';
import { CompanyStatus } from '@root/enums/company-status.enum';

// Status options for the dropdown
export const statusOptions = [
  { _id: CompanyStatus.LEAD, label: CompanyStatus.LEAD },
  { _id: CompanyStatus.WITH_COMPLIANCE, label: CompanyStatus.WITH_COMPLIANCE },
  {
    _id: CompanyStatus.WITH_PARTNER_BANK,
    label: CompanyStatus.WITH_PARTNER_BANK,
  },
  {
    _id: CompanyStatus.APPLICATION_APPROVED,
    label: CompanyStatus.APPLICATION_APPROVED,
  },
  {
    _id: CompanyStatus.APPLICATION_REJECTED,
    label: CompanyStatus.APPLICATION_REJECTED,
  },
];

// Download options for the dropdown
export const downloadOptions = [
  { id: '1', title: 'Download PDF' },
  { id: '2', title: 'Download Excel' },
  { id: '3', title: 'Download CSV' },
];

// Form data interface
export interface ChangeStatusFormData {
  status: { _id: string; label: string } | null;
  reasonForUpdate: string;
}

// Validation schema for the change status form
export const changeStatusValidationSchema = Yup.object().shape({
  status: Yup.object()
    .shape({ _id: Yup.string().required(), label: Yup.string().required() })
    .required('Status is required'),
  reasonForUpdate: Yup.string().nullable(),
}) as Yup.ObjectSchema<ChangeStatusFormData>;

// Assign To options for the dropdown
export const assignToOptions = [
  { _id: '1', label: 'Compliance Admin' },
  { _id: '2', label: 'Compliance Manager' },
  { _id: '3', label: 'Compliance Officer' },
  { _id: '4', label: 'Compliance Analyst' },
  { _id: '5', label: 'Senior Compliance Admin' },
];

// Assign To form data interface
export interface AssignToFormData {
  assignTo: { _id: string; label: string } | null;
  reasonForChange: string;
}

// Validation schema for the assign to form
export const assignToValidationSchema = Yup.object().shape({
  assignTo: Yup.object()
    .shape({ _id: Yup.string().required(), label: Yup.string().required() })
    .required('Compliance person is required'),
  reasonForChange: Yup.string().nullable(),
}) as Yup.ObjectSchema<AssignToFormData>;

// Compliance Status options for the dropdown
export const complianceStatusOptions = [
  { _id: '1', label: 'Not Started' },
  { _id: '2', label: 'Screening' },
  { _id: '4', label: 'Awaiting Customer Response' },
  { _id: '3', label: 'Approved' },
];

// Update Compliance Status form data interface
export interface UpdateComplianceStatusFormData {
  status: { _id: string; label: string } | null;
  reasonForChange: string;
}

// Validation schema for the update compliance status form
export const updateComplianceStatusValidationSchema = Yup.object().shape({
  status: Yup.object()
    .shape({ _id: Yup.string().required(), label: Yup.string().required() })
    .required('Status is required'),
  reasonForChange: Yup.string().nullable(),
}) as Yup.ObjectSchema<UpdateComplianceStatusFormData>;

// Application Type options for the dropdown
export const applicationTypeOptions = [
  { _id: '1', label: 'High' },
  { _id: '2', label: 'Medium' },
  { _id: '3', label: 'Low' },
  { _id: '4', label: 'Critical' },
  { _id: '5', label: 'Standard' },
];

// Change Type form data interface
export interface ChangeTypeFormData {
  status: { _id: string; label: string } | null;
  reasonForUpdate: string;
}

// Validation schema for the change type form
export const changeTypeValidationSchema = Yup.object().shape({
  status: Yup.object()
    .shape({ _id: Yup.string().required(), label: Yup.string().required() })
    .required('Status is required'),
  reasonForUpdate: Yup.string().nullable(),
}) as Yup.ObjectSchema<ChangeTypeFormData>;

// Update Approval Date form data interface
// Verification History data interface
export interface VerificationHistoryData {
  created: string;
  logName: string;
  activity: string;
  ipAddress: string;
  status: string;
  ipCountry: string;
}

// Rejection reason shape expected by API (/sumsub/rejected-status)
export interface RejectionReasonPayload {
  fraud: string[];
  finance: string[];
  regulation: string[];
  abuse: string[];
}

export const REJECTION_REASON_DEFAULT: RejectionReasonPayload = {
  fraud: [],
  finance: [],
  regulation: [],
  abuse: [],
};

// Rejection reason option: value is API payload value, label is display text
export interface RejectionReasonOption {
  value: string;
  label: string;
  category: keyof RejectionReasonPayload;
}

// Options grouped by API category (Resubmission-style + Final rejection-style)
export const REJECTION_REASON_OPTIONS: RejectionReasonOption[] = [
  // Fraud
  { value: 'documentForgery', label: 'Document forgery', category: 'fraud' },
  { value: 'multiAccounting', label: 'Multi accounting', category: 'fraud' },
  { value: 'fakeContactData', label: 'Fake contact data', category: 'fraud' },
  { value: 'imageManipulation', label: 'Image manipulation', category: 'fraud' },
  { value: 'stolenIdentity', label: 'Stolen identity', category: 'fraud' },
  { value: 'selfieMismatch', label: 'Selfie mismatch', category: 'fraud' },
  { value: 'fake', label: 'Fake', category: 'fraud' },
  { value: 'highRiskProfile', label: 'High risk profile', category: 'fraud' },
  { value: 'deepfake', label: 'Deepfake', category: 'fraud' },
  { value: 'template', label: 'Template', category: 'fraud' },
  { value: 'fraudNetwork', label: 'Fraud network', category: 'fraud' },
  { value: 'differentPeople', label: 'Different people', category: 'fraud' },
  { value: 'printedCopyOfId', label: 'Printed copy of ID', category: 'fraud' },
  { value: 'livenessWithPhone', label: 'Liveness with phone', category: 'fraud' },
  { value: 'bypassAttempts', label: 'Bypass attempts', category: 'fraud' },
  { value: 'forcedVerification', label: 'Forced verification', category: 'fraud' },
  // Finance
  { value: 'chargeback', label: 'Chargeback', category: 'finance' },
  { value: 'suspiciousAccounts', label: 'Suspicious accounts', category: 'finance' },
  { value: 'highRiskPaymentMethod', label: 'High risk payment method', category: 'finance' },
  { value: 'moneyMuling', label: 'Money muling', category: 'finance' },
  { value: 'cardscam', label: 'Card scam', category: 'finance' },
  // Regulation
  { value: 'sanctionedJurisdiction', label: 'Sanctioned jurisdiction', category: 'regulation' },
  { value: 'sanctionedPerson', label: 'Sanctioned person', category: 'regulation' },
  { value: 'missingRequiredDocuments', label: 'Missing required documents', category: 'regulation' },
  { value: 'age', label: 'Age', category: 'regulation' },
  { value: 'duplicate', label: 'Duplicate', category: 'regulation' },
  { value: 'wrongRegion', label: 'Wrong region', category: 'regulation' },
  { value: 'wrongResidency', label: 'Wrong residency', category: 'regulation' },
  { value: 'pep', label: 'PEP', category: 'regulation' },
  { value: 'sanctionLists', label: 'Sanction lists', category: 'regulation' },
  { value: 'criminalRecords', label: 'Criminal records', category: 'regulation' },
  { value: 'adverseMedia', label: 'Adverse media', category: 'regulation' },
  { value: 'restrictedPerson', label: 'Restricted person', category: 'regulation' },
  // Resubmission / data issues (regulation or abuse depending on backend)
  { value: 'fullNameIssue', label: 'Full name issue', category: 'regulation' },
  { value: 'dateOfBirthIssue', label: 'Date of birth issue', category: 'regulation' },
  { value: 'addressIssue', label: 'Address issue', category: 'regulation' },
  { value: 'dataMismatch', label: 'Data mismatch', category: 'regulation' },
  { value: 'incorrectTin', label: 'Incorrect TIN', category: 'regulation' },
  { value: 'incorrectSsn', label: 'Incorrect SSN', category: 'regulation' },
  { value: 'incorrectBvn', label: 'Incorrect BVN', category: 'regulation' },
  { value: 'differentDocs', label: 'Different docs', category: 'regulation' },
  // Abuse
  { value: 'automatedBehavior', label: 'Automated behavior', category: 'abuse' },
  { value: 'spam', label: 'Spam', category: 'abuse' },
];

// Update Sumsub Status form data interface
export interface UpdateSumsubStatusFormData {
  status: { _id: string; label: string } | null;
  action?: string;
  reasonForChange: string;
  reason?: RejectionReasonPayload;
}

export const sumsubStatusOptions = [
  { _id: '1', label: 'Approved' },
  { _id: '2', label: 'Rejected' },
  { _id: '3', label: 'Re-verification Required' },
];

export const sumsubRequiredActionOptions = [
  { _id: '1', label: 'Reinitaite Verification Process' },
  { _id: '2', label: 'Provide Documents' },
];

// Validation schema for the update sumsub status form
export const updateSumsubStatusValidationSchema = Yup.object().shape({
  status: Yup.object()
    .shape({ _id: Yup.string().required(), label: Yup.string().required() })
    .required('Status is required'),
  action: Yup.string().nullable(),
  reasonForChange: Yup.string().nullable(),
  reason: Yup.object()
    .shape({
      fraud: Yup.array().of(Yup.string()),
      finance: Yup.array().of(Yup.string()),
      regulation: Yup.array().of(Yup.string()),
      abuse: Yup.array().of(Yup.string()),
    })
    .nullable(),
}) as Yup.ObjectSchema<UpdateSumsubStatusFormData>;

// Require at least one rejection reason when status is Rejected
export const validateRejectionReasons = (reason: RejectionReasonPayload | undefined): boolean => {
  if (!reason) return false;
  const total =
    (reason.fraud?.length ?? 0) +
    (reason.finance?.length ?? 0) +
    (reason.regulation?.length ?? 0) +
    (reason.abuse?.length ?? 0);
  return total >= 1;
};

// Mock verification history data
export const verificationHistoryData: VerificationHistoryData[] = [
  {
    created: '30/11/2025',
    logName: 'User status updated',
    activity: 'User Active',
    ipAddress: '154.57.223.230',
    status: 'Approved',
    ipCountry: 'Pakistan',
  },
  {
    created: '30/11/2025',
    logName: 'User status updated',
    activity: 'User Active',
    ipAddress: '154.57.223.230',
    status: 'Rejected',
    ipCountry: 'Pakistan',
  },
  {
    created: '30/11/2025',
    logName: 'User status updated',
    activity: 'User Active',
    ipAddress: '154.57.223.230',
    status: 'Reverification Required',
    ipCountry: 'Pakistan',
  },
];


 // Columns for Verification History table
 export const verificationHistoryColumns = [
  {
    id: 'created',
    accessorFn: (row: any) => row.created,
    header: 'Created',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'logName',
    accessorFn: (row: any) => row.logName,
    header: 'Log Name',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'activity',
    accessorFn: (row: any) => row.activity,
    header: 'Activity',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'ipAddress',
    accessorFn: (row: any) => row.ipAddress,
    header: 'IP Address',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
  {
    id: 'status',
    accessorFn: (row: any) => row.status,
    header: 'Status',
    cell: (info: any) => {
      const status = info.getValue() as string;
      return (
        <ChipStatus
          label={status}
          type={
            status === 'Approved'
              ? 'success'
              : status === 'Rejected'
              ? 'error'
              : 'info'
          }
          size="small"
          shape="rounded"
          backgroundColor={
            status === 'Approved'
              ? 'success.100'
              : status === 'Rejected'
              ? 'error.100'
              : 'info.100'
          }
          textColor={
            status === 'Approved'
              ? 'success.600'
              : status === 'Rejected'
              ? 'error.600'
              : 'info.600'
          }
          sx={{
            borderRadius: '4px',
            px: 1,
            py: 0.5,
            fontWeight: 600,
            fontSize: '12px',
          }}
        />
      );
    },
    isSortable: true,
  },
  {
    id: 'ipCountry',
    accessorFn: (row: any) => row.ipCountry,
    header: 'IP Country',
    cell: (info: any) => info.getValue() as string,
    isSortable: true,
  },
];