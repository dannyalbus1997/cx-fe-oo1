export interface AllUsersTabInterface {
  id: number;
  userId: string;
  userName: string;
  email: string;
  userStatus: string;
  isActive?: boolean; // Active status from API
  ComplianceStatus: string;
  role: string;
  timeStamp: string;
}
