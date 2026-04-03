"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import { useEffect } from "react";
import { Crypto } from "@root/sections/app/transfer-and-payments/crypto";

const Page: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Transfers & Payments");
    setSubtitle(
      "Enable secure crypto transfers and on-chain payment execution between wallets.",
    );
    setShowBackButton(true, paths?.makePayment);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <Crypto />;
};

export default Page;

