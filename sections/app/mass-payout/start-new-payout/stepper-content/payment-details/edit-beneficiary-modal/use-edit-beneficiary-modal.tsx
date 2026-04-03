"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { getEditBeneficiaryDefaultValues } from "./edit-beneficiary-modal.data";
import type { EditBeneficiaryFormValues } from "./edit-beneficiary-modal.data";
import type { EditBeneficiaryModalPropsI } from "./edit-beneficiary-modal.interface";
import { useUpdateMassPayoutBeneficiaryMutation } from "@root/services/app/mass-payout/mass-payout-api";
import { useAccountDetails } from "../../account-details/use-account-details";

export const useEditBeneficiaryModal = ({
  open,
  onClose,
  beneficiary,
  massPayoutId,
}: EditBeneficiaryModalPropsI) => {
  
  const {selectedBankAccountNumber} = useAccountDetails();

  const methods = useForm<EditBeneficiaryFormValues>({
    defaultValues: getEditBeneficiaryDefaultValues(null),
  });

  const [updateBeneficiary, { isLoading: isUpdatingBeneficiary }] = useUpdateMassPayoutBeneficiaryMutation();

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (open && beneficiary) {
      reset(getEditBeneficiaryDefaultValues(beneficiary));
    }
  }, [open, beneficiary, reset]);

  const onSubmit = async (data: EditBeneficiaryFormValues) => {
    if (!beneficiary) return;

    const body = {
      beneficiaryName: data?.beneficiaryName ?? "",
      currency: typeof data?.currency === "object" ? data?.currency?._id ?? "" : data?.currency ?? "",
      paymentMethod: typeof data?.paymentMethod === "object" ? data?.paymentMethod?._id ?? "" : data?.paymentMethod ?? "",
      country: typeof data?.country === "object" ? data?.country?._id ?? "" : data?.country ?? "",
      city: data?.city ?? "",
      postCode: data?.postCode ?? "",
      iban: data?.iban ?? "",
      swiftBicCode: data?.swiftBicCode ?? "",
      beneficiaryReference: data?.beneficiaryReference ?? "",
      amount: data?.amount ?? "",
      address: data?.address ?? "",
      accountNumber: selectedBankAccountNumber ?? "",
    };

    try {
      await updateBeneficiary({
        massPayoutId: massPayoutId,
        // beneficiaryId: beneficiary?.rowId ?? "",
        body,
      }).unwrap();
      toast.success("Beneficiary updated successfully");
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to update beneficiary");
    }
  };

  return { methods, handleSubmit, onSubmit, isUpdatingBeneficiary };
};
