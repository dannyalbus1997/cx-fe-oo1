export const paths = {
  dashboard: "/dashboard",
  invoices: {
    base: "/invoices",
    createInvoice: "/invoice/create-invoice",
    viewInvoice: (id: string | number) => `/invoices/view?id=${id}`,
  },
  onboarding: {
    base: "/onboarding",
    createInvoice: "/onboarding/create-invoice",
  },
  clientDetails: {
    base: "/client-details",
    caseDetail: (id: string) => `/client-details/cases?id=${id}`,
  },
  clientDesk: {
    base: "/client-desk",
    caseDetails: (id: string) => `/client-desk/cases?id=${id}`,
  },
  accounts: "/accounts",
  accountsTransactionDetails: "/accounts/transaction-details",
  myRequests: "/accounts/my-requests",
  myCryptoRequests: "/accounts/crypto-my-request",
  transactions: {
    base: "/transactions",
    detail: (id: string) => `/transactions/${id}`
  },
  statements: {
    base: "/statements",
    generateStatements: "/statements/generate-statements",
  },
  cryptoExchange: "/crypto-exchange",
  currencyExchange: "/currency-exchange",
  massPayout: {
    base: "/mass-payout",
    detail: "/mass-payout/detail",
    startNewPayout: "/mass-payout/start-new-payout",
  },
  startNewPayout: "/mass-payout/startnewpayout",
  beneficiary: {
    base: "/beneficiary",
    add: "/beneficiary/add",
    view: "/beneficiary/view",
    addCrypto: "/beneficiary/crypto",
    viewCrypto: (id: string) => `/beneficiary/crypto/view?id=${id}`,
  },
  transferAndPayments: "/transfer-and-payments",
  makePayment: "/transfer-and-payments/make-payment",
  payout: "/transfer-and-payments/make-payment/payout",
  transfer: "/transfer-and-payments/make-payment/transfer",
  crypto: (id?: string, name?: string) => {
    const base = "/transfer-and-payments/make-payment/crypto";
    if (id == null && name == null) return base;
    const params = new URLSearchParams();
    if (id != null) params.set("id", id);
    if (name != null) params.set("name", name);
    return `${base}?${params.toString()}`;
  },
  settings: {
    base: "/settings",
    accountTypes: "/settings/account-types",
    partnerBank: "/settings/partner-bank",
    FxRates: "/settings/fx-rates",
    TeamsProfiles: "/settings/team-profiles",
    RolesPermissions: "/settings/add-role",
    AddFeeProfile: "/settings/add-fee-profile",
    AddCryptoFeeProfile: "/settings/add-crypto-fee-profile",
    FeeProfiles: "/settings/fee-profiles",
    FeePlan: "/settings/add-fee-plan",
    endUserProfile: "/settings/endUserProfile",
    addUser: "/settings/add-user",
    DeductionForm: "/settings/deduction-form"
  },
  auth: {
    base: "/login",
    signup: "/signup",
    forgotPassword: "/forgot-password",
    changePassword: "/change-password",
    checkYourEmail: "/check-your-email",
    resetPassword: "/reset-password",
    login2FA: "/login-2fa",
  },
  profile: "/profile",
  termsAndConditions: "/terms-and-conditions",
  privacyPolicy: "/privacy-policy",
  accountAndWalletRequests: {
    base: "/account-and-wallet-requests",
  },

};
