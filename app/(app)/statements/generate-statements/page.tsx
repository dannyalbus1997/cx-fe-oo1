"use client";

import React, { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { paths } from "@root/path";
import { GeneratedStatements } from "@root/sections/app/statements/generate-statements";

const GenerateStatementsPage: React.FC = () => {
  const { setTitle, setSubtitle, setShowBackButton } = usePageHeader();

  useEffect(() => {
    setTitle("Statements");
    setSubtitle("Generate and download your statements with ease.");
    setShowBackButton(true, paths.statements.base);

    return () => {
      setShowBackButton(false);
    };
  }, [setTitle, setSubtitle, setShowBackButton]);

  return <GeneratedStatements />;
};

export default GenerateStatementsPage;
