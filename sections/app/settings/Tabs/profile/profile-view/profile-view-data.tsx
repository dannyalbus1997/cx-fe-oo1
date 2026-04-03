import type { ProfileData } from "../profile-data";

export interface ProfileViewProps {
  data: ProfileData;
  onEdit: () => void;
  profileFields: any[];
  verificationConfig: any;
  onVerificationClick?: () => void;
  isLoadingProfile?: boolean;
}
