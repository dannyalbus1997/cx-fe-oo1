"use client";
import { useState, useCallback, useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { addManuallySectionStyles } from "./add-benificiaries.styles";
import { PAGINATION } from "@root/utils";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import { useGetMassPayoutBeneficiariesAccountsQuery } from "@root/services/app/mass-payout/mass-payout-api";

const useAddManuallySection = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const { setValue, watch } = useFormContext();
  const [selectedBeneficiaries, setSelectedBeneficiaries] = useState<string[]>(
    watch("selectedBeneficiaries") || []
  );

  const { data: beneficiaries } = useGetMassPayoutBeneficiariesAccountsQuery({
    params: {
      offset: PAGINATION?.CURRENT_PAGE,
      limit: PAGINATION?.PAGE_LIMIT,
      search: searchQuery,
    },
  });

  const beneficiariesList = useMemo(() => {
    const emptyToNa = (v: any) =>
      v == null || (typeof v === "string" && v.trim() === "")
        ? "N/A"
        : String(v).trim();

    const raw = beneficiaries?.data;
    const records = Array.isArray(raw) ? raw : (raw as { records?: any[] })?.records ?? [];
    return records?.map((account: any) => {
      const nameVal = emptyToNa(account?.accountFriendlyName);
      const name =
        nameVal !== "N/A" ? nameVal : emptyToNa(account?.bankAccountHolderName);
      const accNum = emptyToNa(account?.accountNumber);
      const accountNumber = accNum !== "N/A" ? accNum : emptyToNa(account?.iban);
      const locationParts = [account?.bankCity, account?.bankCountry]
        .map((v) => emptyToNa(v))
        .filter((v) => v !== "N/A");
      const location =
        locationParts.length > 0 ? locationParts.join(", ") : "N/A";
      const bankName = emptyToNa(account?.bankName);

      return {
        ...account,
        id: account?.id,
        name,
        accountNumber,
        location,
        bankName,
      };
    });
  }, [beneficiaries]);

  const handleSearch = useCallback((searchQuery: string) => {
    setSearchQuery(searchQuery);
  }, []);


  const handleCheckboxChange = useCallback(
    (beneficiaryId: string, checked: boolean) => {
      const newSelection = checked
        ? selectedBeneficiaries.includes(beneficiaryId)
          ? selectedBeneficiaries
          : [...selectedBeneficiaries, beneficiaryId]
        : selectedBeneficiaries.filter((id) => id !== beneficiaryId);
      setValue("selectedBeneficiaries", newSelection);
      setSelectedBeneficiaries(newSelection);

      const currentDetails = watch("selectedBeneficiariesDetails") || [];
      if (checked) {
        const alreadyAdded = currentDetails.some((d: any) => d.id === beneficiaryId);
        if (!alreadyAdded) {
          const detail = beneficiariesList?.find((b: any) => b.id === beneficiaryId);
          if (detail) {
            setValue("selectedBeneficiariesDetails", [
              ...currentDetails,
              {
                id: detail?.id,
                name: detail?.name,
                accountNumber: detail?.accountNumber,
                location: detail?.location,
                bankName: detail?.bankName,
              },
            ]);
          }
        }
      } else {
        setValue(
          "selectedBeneficiariesDetails",
          currentDetails.filter((d: any) => d.id !== beneficiaryId)
        );
      }
    },
    [setValue, watch, selectedBeneficiaries, beneficiariesList]
  );

  const handleAddNewBeneficiary = () => {
    router?.push(`${paths?.beneficiary?.add}`);
  };

  const styles = addManuallySectionStyles;

  return {
    searchQuery,
    handleSearch,
    beneficiariesList,
    handleCheckboxChange,
    selectedBeneficiaries,
    handleAddNewBeneficiary,
    styles,
  };
};

export default useAddManuallySection;
