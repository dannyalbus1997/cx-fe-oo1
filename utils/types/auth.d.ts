export interface AuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: any;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ChangePasswordCredentials {
  oldPassword: string;
  newPassword: string;
}

export interface SignUpPayload {
  companyName: string;
  tradingName: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  registrationNumber: string;
  businessDetails: {
    industry: string;
    annualTurnover: string;
    expectedRevenueAmount: string;
    averageTradeSize: string;
    transactionFrequency: string;
    interestedServices: string[];
    mainReasonsForUsingServices: string[];
    businessActivitiesDescription: string;
    sourceOfFunds: string;
    countriesOfOperation: string[];
    countriesForCryptoAssets: string[];
    agreeToTerms: boolean;
  };
  address: string;
  country: string;
}

export interface SignInResponse {
  error?: string; // To capture errors if any
  ok: boolean;
  url?: string; // Redirect URL returned by NextAuth
}
// type LoginAction = PayloadAction<AuthState>;
