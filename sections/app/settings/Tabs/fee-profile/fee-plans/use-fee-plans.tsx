"use client";
import { paths } from "@root/path";
import { useGetFeeProfilesQuery } from "@root/services/app/settings/fee-profiles/fee-api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FeePlanData } from "../fee-profile.interface";

function useFeePlans() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const offset = (currentPage - 1) * limit;

  const queryParams: any = {
    offset,
    limit,
  };

  if (debouncedSearch) {
    queryParams.search = debouncedSearch;
  }

  const { data, isLoading: isGettingFeeProfiles } = useGetFeeProfilesQuery({
    params: queryParams,
  });

  const feeProfilesData = data?.data?.records || [];
  const paginationMeta = data?.data?.meta;
  const totalPages = paginationMeta?.pages || 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const handleView = (feeProfile: FeePlanData) => {
    router?.push(
      `${paths?.settings?.AddFeeProfile}?view-fee-profile&feeProfileId=${feeProfile?.id}`,
    );
  };

  const handleEdit = (feeProfile: FeePlanData) => {
    router?.push(
      `${paths?.settings?.AddFeeProfile}?edit-fee-profile&feeProfileId=${feeProfile?.id}`,
    );
  };

  return {
    handleView,
    handleEdit,
    searchQuery,
    setSearchQuery,
    handlePageChange,
    feeProfilesData,
    currentPage,
    totalPages,
    isGettingFeeProfiles,
  };
}

export default useFeePlans;
