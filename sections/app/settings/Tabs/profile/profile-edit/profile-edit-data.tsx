import type { ProfileData } from "../profile-data";

export interface ProfileEditProps {
  initialData: ProfileData;
  onCancel: () => void;
  onSave: (data: ProfileData) => void;
  profileFields: any[];
  verificationConfig: any;
  onVerificationClick?: () => void;
  isLoading?: boolean;
}
