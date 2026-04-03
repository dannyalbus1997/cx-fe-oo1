"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { OnBoarding } from "@root/sections/app/onboarding";
import { useEffect } from "react";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Onboarding");
    setSubtitle(
      "Smart onboarding that moves your clients from signup to activation.",
    );
  }, [setTitle, setSubtitle]);

  return <OnBoarding />;
};

export default Page;
