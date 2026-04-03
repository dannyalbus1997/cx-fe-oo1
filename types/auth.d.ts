interface AuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  requires2FA: boolean | null;
  user: any;
}

interface LoginCredentials {
  email: string;
  password: string;
}
interface ChangePasswordCredentials {
  oldPassword: string;
  newPassword: string;
}

interface SignUpPayload {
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

type SetAuthTokenAction = PayloadAction<AuthState>;
type LoginAction = PayloadAction<AuthState>;

