export type RiskType = "Low" | "Medium" | "High";
export type ComplianceStatus = "Not Started" | "In Progress" | "Completed" | "Rejected";
export type CompanyStatus = "Lead" | "Active" | "Inactive" | "Suspended";
export type SumsubVerificationStatus = "created" | "pending" | "approved" | "rejected" | "action_required";

export interface PrimaryUser {
  id: string;
  sumsubApplicantId: string | null;
  sumsubReviewResult: string | null;
  sumsubVerificationStatus: SumsubVerificationStatus;
  profileImageUrl: string | null;
  firstName: string;
  lastName: string;
  email: string;
}

export interface ComplianceUser {
  id: string;
  sumsubApplicantId: string | null;
  sumsubReviewResult: string | null;
  sumsubVerificationStatus: SumsubVerificationStatus;
  profileImageUrl: string | null;
  firstName: string;
  lastName: string;
  email: string;
}

export interface ManagerRole {
  id: string;
  name: string;
  description: string;
  type: string;
}

export interface ManagerInfo {
  id: string;
  roleId: string;
  reason: string | null;
  firstName: string;
  lastName: string;
  email: string;
  role: ManagerRole;
}

export interface CompanyData {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  tradingName: string | null;
  registrationNumber: string | null;
  registrationDate: string | null;
  expiryDate: string | null;
  email: string | null;
  regulatoryDetails: string | null;
  taxCountry: string | null;
  taxNumber: string | null;
  country: string | null;
  businessDetails: string | null;
  address: string | null;
  registeredAddress: string | null;
  registeredCountry: string | null;
  state: string | null;
  city: string | null;
  zip: string | null;
  phone: string | null;
  website: string | null;
  logo: string | null;
  isActive: boolean;
  status: CompanyStatus | string;
  complianceStatus: ComplianceStatus | string;
  riskType: RiskType | string;
  partnerBankId: string | null;
  compliancePersonId: string | null;
  accountManagerId: string | null;
  approvedAt: string | null;
  approvedBy: string | null;
  reason: string | null;
  openPaydId: string | null;
  checklistData: unknown | null;
  openPaydAccountHolderId: string | null;
  openPaydStatus: string | null;
  primaryUser: PrimaryUser | null;
  complianceUser: ComplianceUser | null;
  accountManager: ManagerInfo;
}

export interface GetCompanyByIdResponse {
  data: CompanyData;
  message: string;
  errors: unknown | null;
}

export interface AccountInformationProps {
  companyInfo?: CompanyData;
}
