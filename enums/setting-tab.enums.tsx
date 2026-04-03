export enum SettingTabEnum {
  PROFILE = "Profile",
  SECURITY = "Security",
  ACCOUNT_TYPES = "Account Types",
  SERVICE_PROVIDER = "Service Provider",
  FX_RATES = "FX Rates",
  TEAM_PROFILES = "Team Profiles",
  ROLES = "Roles",
  FEE_PROFILES = "Fee Profiles",
  ACCOUNT_INTEGRATION_FEE = "Account Integration Fee",
  ONBOARDING_FEES = "Onboarding Fees",
}

export enum SumsubWebHookResponseResult {
  GREEN = 'GREEN',
  RED = 'RED',
}

export enum VerificationHistoryStatus {
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
  REVERIFICATION_REQUIRED = 'Reverification Required',
}

export enum CompanyStatus {
  LEAD = 'Lead',
  WITH_COMPLIANCE = 'With Compliance',
  WITH_PARTNER_BANK = 'With Partner Bank',
  APPLICATION_APPROVED = 'Application Approved',
  APPLICATION_REJECTED = 'Application Rejected',
  ACTIVE = 'Active',
  UNDER_REVIEW = 'Under Review',
  FREEZING_ORDER = 'Freezing Order',
  BLOCKED = 'Blocked',
  OFFBOARDED = 'Offboarded',
}

export enum CompanyComplianceStatus {
  NOT_STARTED = 'Not Started',
  SCREENING = 'Screening',
  APPROVED = 'Approved',
  AWAITING_CUSTOMER_RESPONSE = 'Awaiting Customer Response',
}

export enum SumsubVerificationStatus {
  CREATED = 'created', // init || reset
  UNDER_REVIEW = 'under_review', // pending || onHold
  APPROVED = 'approved', // completed
  REJECTED = 'rejected', // final
  ACTION_REQUIRED = 'action_required', // awaitingUser || retry
  COMPLETED = 'completed', // completed
  PENDING = 'pending', // pending
}

export enum AccountStatus {
  REJECTED = 'Rejected',
  PENDING = 'Pending',
  APPROVED = 'Approved',
  AWAITING_CUSTOMER_RESPONSE = 'Awaiting Customer Response',
}
