"use client";
import { useEffect } from "react";
import { Transfer } from "@root/sections/app/transfer-and-payments/transfer";
import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";

const Page: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Transfers & Payments");
    setSubtitle(
      "Enable secure fund transfers and payment execution between accounts.",
    );
    setShowBackButton(true, paths?.makePayment);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <Transfer />;
};

export default Page;

