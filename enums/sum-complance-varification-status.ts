export enum SumsubVerificationStatus {
    CREATED = 'created', // init || reset
    UNDER_REVIEW = 'under_review', // pending || onHold
    APPROVED = 'approved', // completed
    REJECTED = 'rejected', // final
    ACTION_REQUIRED = 'action_required', // awaitingUser || retry
  }

  export enum CompanyComplianceStatus {
    NOT_STARTED = 'Not Started',
    SCREENING = 'Screening',
    APPROVED = 'Approved',
    AWAITING_CUSTOMER_RESPONSE = 'Awaiting Customer Response',
  }