"use client";

import { usePageHeader } from "@root/contexts/page-header-context";
import { CaseDetails } from "@root/sections/app/client-desk/cases/case-details";
import { useEffect } from "react";

function CaseDetailPage() {
  const { setTitle, setSubtitle } = usePageHeader();
  useEffect(() => {
    setTitle("Client Desk");
    setSubtitle(
      "Raise Cases and track resolutions in one place.",
    );
  }, [setTitle, setSubtitle]);

  return (
    <CaseDetails />
  );
}

export default CaseDetailPage;
