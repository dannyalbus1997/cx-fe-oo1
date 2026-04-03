"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { paths } from "@root/path";
import {
  useAddCryptoBeneficiaryMutation,
  usePatchCryptoBeneficiaryMutation,
} from "@services/app/crypto-beneficiaries-api";
import type { AddCryptoBeneficiaryFormValues } from "./add-crypto-beneficiary.interface";
import {
  DEFAULT_ADD_CRYPTO_BENEFICIARY_VALUES,
  getAddCryptoBeneficiaryValidationSchema,
} from "./add-crypto-beneficiary.data";

export const useAddCryptoBeneficiary = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const beneficiaryId = searchParams.get("beneficiaryId");
  const urlFirstName = searchParams.get("firstName") ?? "";
  const urlLastName = searchParams.get("lastName") ?? "";
  const isAddingWallet = !!beneficiaryId;

  const [addCryptoBeneficiary] = useAddCryptoBeneficiaryMutation();
  const [patchCryptoBeneficiary] = usePatchCryptoBeneficiaryMutation();

  const methods = useForm<AddCryptoBeneficiaryFormValues>({
    resolver: yupResolver(getAddCryptoBeneficiaryValidationSchema()) as any,
    defaultValues: isAddingWallet
      ? { ...DEFAULT_ADD_CRYPTO_BENEFICIARY_VALUES, firstName: urlFirstName, lastName: urlLastName }
      : DEFAULT_ADD_CRYPTO_BENEFICIARY_VALUES,
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = useCallback(
    async (values: AddCryptoBeneficiaryFormValues) => {
      try {
        const formData = new FormData();
        formData.append("firstName", values.firstName);
        formData.append("lastName", values.lastName);
        formData.append("coin", values.coin?.label ?? "");
        formData.append("network", values.network?.label ?? "");
        formData.append("walletAddress", values.walletAddress);
        if (values.attachment) {
          formData.append("attachment", values.attachment);
        }

        if (isAddingWallet && beneficiaryId) {
          await patchCryptoBeneficiary({ id: beneficiaryId, body: formData }).unwrap();
          toast.success("Wallet added successfully");
        } else {
          await addCryptoBeneficiary(formData).unwrap();
          toast.success("Beneficiary added successfully");
        }

        reset();
        router.push(paths.beneficiary.base);
      } catch (err: unknown) {
        const message =
          (err as any)?.data?.message ??
          (err as any)?.message ??
          (isAddingWallet ? "Failed to add wallet" : "Failed to add beneficiary");
        toast.error(message);
      }
    },
    [addCryptoBeneficiary, patchCryptoBeneficiary, isAddingWallet, beneficiaryId, reset, router],
  );

  const handleCancel = () => {
    router.push(paths.beneficiary.base);
  };

  return {
    methods,
    handleSubmit,
    onSubmit,
    handleCancel,
    isAddingWallet,
  };
};

