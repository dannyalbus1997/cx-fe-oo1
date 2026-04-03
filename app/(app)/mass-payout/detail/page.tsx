"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { MassPayoutDetail } from "@root/sections/app/mass-payout/detail";
import { useEffect } from "react";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Mass Payout");
    setSubtitle("Manage and submit large payment batches effortlessly.");


  }, [setTitle, setSubtitle]);

  return <MassPayoutDetail />;
};

export default Page;

