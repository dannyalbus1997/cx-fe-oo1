export interface AddFeeProfileFormValues {
  feeProfileName: string;
  description: string;
  serviceProviderId: string | { id: string; name?: string } | null;
}

export interface AddFeeProfileProps {
  mode?: "add" | "edit" | "view";
}

export interface UseAddFeeProfileProps {
  mode?: "add" | "edit" | "view";
}

export interface FeePlanData {
  id: number | string;
  feeProfileName: string;
  createdAt: string;
}

export interface FeePlansColumnsProps {
  handleView: (feePlan: FeePlanData) => void;
  handleEdit: (feePlan: FeePlanData) => void;
}
