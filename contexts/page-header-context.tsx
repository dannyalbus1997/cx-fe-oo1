"use client";

import React, { createContext, useContext, useState, type ReactNode } from "react";

interface PageHeaderContextType {
  title: string;
  subtitle: string;
  showBackButton: boolean;
  backButtonPath?: string;
  setTitle: (title: string) => void;
  setSubtitle: (subtitle: string) => void;
  setShowBackButton: (show: boolean, path?: string) => void;
}

const PageHeaderContext = createContext<PageHeaderContextType | undefined>(
  undefined,
);

export function PageHeaderProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string>("");
  const [subtitle, setSubtitle] = useState<string>("");
  const [showBackButton, setShowBackButtonState] = useState<boolean>(false);
  const [backButtonPath, setBackButtonPath] = useState<string | undefined>(
    undefined,
  );

  const setShowBackButton = (show: boolean, path?: string) => {
    setShowBackButtonState(show);
    setBackButtonPath(path);
  };

  return (
    <PageHeaderContext.Provider
      value={{
        title,
        subtitle,
        showBackButton,
        backButtonPath,
        setTitle,
        setSubtitle,
        setShowBackButton,
      }}
    >
      {children}
    </PageHeaderContext.Provider>
  );
}

export function usePageHeader() {
  const context = useContext(PageHeaderContext);
  if (context === undefined) {
    throw new Error("usePageHeader must be used within a PageHeaderProvider");
  }
  return context;
}
