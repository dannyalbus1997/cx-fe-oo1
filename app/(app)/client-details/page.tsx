"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { usePageHeader } from "@root/contexts/page-header-context";
import ClientDetails from "@root/sections/app/client-details";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();
  const searchParams = useSearchParams();

  useEffect(() => {
    const source = searchParams.get("source");

    if (source === "accounts") {
      setTitle("Accounts");
      setSubtitle("Manage, activate, and oversee all accounts");
    } else {
      setTitle("Onboarding");
      setSubtitle(
        "Smart onboarding that moves your clients from signup to activation.",
      );
    }
  }, [searchParams, setTitle, setSubtitle]);

  return <ClientDetails />;
};

export default Page;
