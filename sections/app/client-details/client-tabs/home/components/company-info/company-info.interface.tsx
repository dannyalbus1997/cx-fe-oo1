export type RiskType = "Low" | "Medium" | "High";

export type ApplicantStatus =
  | "Lead"
  | "With Compliance"
  | "With Partner Bank"
  | "Application Approved"
  | "Application Rejected";

export type CompanyAccountStatus =
  | "Under Review"
  | "Active"
  | "Freezing Order"
  | "Blocked"
  | "Offboarded";

export interface CompanyInfo {
  id?: string;
  tradingName?: string | null;
  activityLog?: {
    id?: string;
    ipAddress?: string | null;
  };
  country?: string;
  email?: string | null;
  phone?: string | null;
  status?: string;
  companyAccountStatus?: string;
  riskType?: RiskType | string;
  approvedAt?: string | null;
}

export interface CompanyInfoCardProps {
  companyInfo?: CompanyInfo;
  isLoading?: boolean;
}

export type ChipType = "success" | "warning" | "error" | "default";

export interface DropdownOption {
  id: string;
  title: string;
}