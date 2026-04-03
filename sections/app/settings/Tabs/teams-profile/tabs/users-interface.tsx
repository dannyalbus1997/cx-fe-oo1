export interface GetUsersParams {
  limit?: number;
  offset?: number;
  search?: string;
  roleIds?: string[];
  applicationType?: string;
  createdFrom?: string;
  createdTo?: string;
  isActive?: boolean;
}

export interface UserRole {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  slug: string;
  description: string;
  type: string;
  permissions: string[] | null;
  isActive: boolean;
}

export interface UserResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  email: string;
  isTemporaryPassword: boolean;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  middleName: string | null;
  title: string | null;
  dateOfBirth: string | null;
  gender: string;
  nationality: string;
  addressInformation: any | null;
  occupationInformation: any | null;
  taxCountry: string;
  taxNumber: string | null;
  emailVerified: boolean;
  isActive: boolean;
  lastLogin: string | null;
  profileImageUrl: string | null;
  sumsubApplicantId: string | null;
  sumsubVerificationStatus: string | null;
  sumsubReviewResult: any | null;
  sumsubWebhookData: any | null;
  userType: string;
  companyId: string | null;
  roleId: string;
  isTwoFactorEnabled: boolean;
  twoFactorSecret: string | null;
  role: UserRole;
}

export interface UpdateUserStatusParams {
  id: string; 
  isActive: boolean; 
}

export interface GetUsersResponse {
  data: {
    records: UserResponse[];
    meta: {
      page: number;
      pages: number;
      limit: number;
      total: number;
    };
  };
  message: string;
  errors: any;
}

