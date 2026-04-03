"use client";

import { paths } from "@root/path";
import { useGetFeeProfilesQuery } from "@root/services/app/settings/fee-profiles/fee-api";
import { useRouter } from "next/navigation";

type FeeProfileType = "fiat" | "crypto";

function useFeeProfiles(type: FeeProfileType = "fiat") {
  const router = useRouter();

  const { data, isLoading, isFetching } = useGetFeeProfilesQuery({});

  const feeProfilesData = data?.data?.records || [];

  const handleAddFeeProfile = () => {
    router?.push(
      type === "crypto"
        ? paths?.settings?.AddCryptoFeeProfile
        : paths?.settings?.AddFeeProfile
    );
  };

  return {
    handleAddFeeProfile,
    feeProfilesData,
    isLoading,
    isFetching,
  };
}
export default useFeeProfiles;
