"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function useTabIndex(
  paramName: string = "tabIndex",
  defaultValue: number = 0,
) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get tab index from URL, default to provided `defaultValue`
  const tabIndexFromUrl = Number(searchParams.get(paramName)) || defaultValue;
  const [tabIndex, setTabIndex] = useState(tabIndexFromUrl);

  // Sync state with URL when the tab index changes externally
  useEffect(() => {
    setTabIndex(tabIndexFromUrl);
  }, [tabIndexFromUrl]);

  // Sync tab index with URL when changed
  useEffect(() => {
    const currentParams = new URLSearchParams(window.location.search);
    if (tabIndex !== tabIndexFromUrl) {
      currentParams.set(paramName, String(tabIndex));
      router.push(`?${currentParams.toString()}`, { scroll: false });
    }
  }, [tabIndex, tabIndexFromUrl, paramName, router]);

  return [tabIndex, setTabIndex] as const;
}
