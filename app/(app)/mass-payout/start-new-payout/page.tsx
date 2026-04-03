"use client";

import React, { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import { StartNewPayout } from "@root/sections/app/mass-payout/start-new-payout";

const StartNewPayoutPage: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Mass  Payout");
    setSubtitle("Manage and submit large payment batches effortlessly.");
    setShowBackButton(true, paths.massPayout.base);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <StartNewPayout />;
};

export default StartNewPayoutPage;

