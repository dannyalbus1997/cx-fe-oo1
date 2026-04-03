import type { MassPayoutBeneficiaryRecord } from "../payment-details.interface";


export interface EditBeneficiaryModalPropsI {
    open: boolean;
    onClose: () => void;
    onUpdate: (updatedBeneficiary: MassPayoutBeneficiaryRecord) => void;
    beneficiary: MassPayoutBeneficiaryRecord | null;
    massPayoutId: string;
  }

