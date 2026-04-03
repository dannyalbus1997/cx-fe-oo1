"use client";

import React, { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { usePageHeader } from "@root/contexts/page-header-context";
import { CreateInvoicePageSection } from "@root/sections/app/invoices/create-invoice";

const CreateInvoicePage: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "add";
  const id = searchParams.get("id");
  const isEditMode = type === "edit" && id;

  useEffect(() => {
    if (isEditMode) {
      setTitle("Invoices");
      setSubtitle("Edit invoice details.");
    } else {
      setTitle("Invoices");
      setSubtitle("Create a new invoice for your client.");
    }
  }, [isEditMode, setTitle, setSubtitle]);

  const handleSuccess = () => {
    router.push("/invoices");
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <CreateInvoicePageSection
      invoiceId={isEditMode ? Number(id) : null}
      onSuccess={handleSuccess}
      onCancel={handleCancel}
    />
  );
};

export default CreateInvoicePage;
