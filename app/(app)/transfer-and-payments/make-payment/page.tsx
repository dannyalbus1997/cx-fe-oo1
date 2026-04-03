"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { MakePayment } from "@root/sections/app/transfer-and-payments/make-payment";
import { paths } from "@root/path";
import { useEffect } from "react";

const Page: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Transfers & Payments");
    setSubtitle(
      "Enable secure fund transfers and payment execution between accounts.",
    );
    setShowBackButton(true, paths?.transferAndPayments);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <MakePayment />;
};

export default Page;

