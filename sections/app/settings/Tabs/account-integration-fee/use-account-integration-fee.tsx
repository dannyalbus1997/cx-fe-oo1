"use client";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";

function useAccountIntegrationFee() {
  const router = useRouter();

  const handleAddFeePlan = () => {
    router?.push(paths.settings.FeePlan);
  };

  return {
    handleAddFeePlan
  };
}

export default useAccountIntegrationFee;
