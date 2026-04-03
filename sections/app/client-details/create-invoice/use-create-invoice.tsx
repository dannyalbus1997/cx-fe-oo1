"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type {
  CreateInvoiceFormValues,
  ClientDetails,
} from "./create-invoice.interface";
import type { ClientOption } from "./create-invoice.data";
import { MOCK_CLIENT_DATA } from "./create-invoice.data";
import { INVOICES_TABLE_DATA } from "../client-tabs/invoices/Invoices.data";

const validationSchema = yup.object().shape({
  clientEmail: yup
    .object()
    .nullable()
    .test(
      "required",
      "Client Email is required",
      (value) => value !== null && value !== undefined,
    ) as any,
  invoiceType: yup.string().required("Invoice Type is required"),
  partnerBank: yup.string().required("Partner Bank is required"),
  dueDate: yup.string().nullable().required("Due Date is required"),
  currency: yup.string().required("Currency is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),
  referenceNumber: yup.string().optional(),
  emailMessage: yup.string().required("Email Message is required"),
  description: yup.string().required("Description is required"),
}) as yup.ObjectSchema<CreateInvoiceFormValues>;

const useCreateInvoice = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "add";
  const id = searchParams.get("id");
  const isEditMode = type === "edit" && id;

  const [clientDetails, setClientDetails] = useState<ClientDetails | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm<CreateInvoiceFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      clientEmail: null,
      invoiceType: "",
      partnerBank: "",
      dueDate: null,
      currency: "",
      amount: "",
      referenceNumber: "",
      emailMessage: "",
      description: "",
    },
  });

  // Load invoice data for edit mode
  useEffect(() => {
    if (isEditMode && id) {
      INVOICES_TABLE_DATA.find((item) => item.id === Number(id));
    }
  }, [isEditMode, id]);

  const { watch } = methods;
  const clientEmail = watch("clientEmail");

  // Fetch client details when email changes
  const handleEmailBlur = (email: string) => {
    if (email && MOCK_CLIENT_DATA[email.toLowerCase()]) {
      const client = MOCK_CLIENT_DATA[email.toLowerCase()];
      setClientDetails({
        fullName: client.fullName,
        email: client.email,
        accountType: client.accountType,
        country: client.country,
        address: client.address,
      });
    } else {
      setClientDetails(null);
    }
  };

  // Handle client selection from dropdown
  const handleClientSelection = (client: ClientOption | null) => {
    if (client) {
      setClientDetails({
        fullName: client.fullName,
        email: client.email,
        accountType: client.accountType,
        country: client.country,
        address: client.address,
      });
    } else {
      setClientDetails(null);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const handleSubmit = async (data: CreateInvoiceFormValues) => {
    setIsLoading(true);
    try {
      if (isEditMode && id) {
        // TODO: Replace with actual API call for update
        console.log("Updating invoice:", id, data);
      } else {
        // TODO: Replace with actual API call for create
        console.log("Creating invoice:", data);
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Navigate back or to success page
      router.back();
    } catch (error) {
      console.error(
        `Error ${isEditMode ? "updating" : "creating"} invoice:`,
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    methods,
    clientDetails,
    isLoading,
    handleEmailBlur,
    handleClientSelection,
    handleCancel,
    handleSubmit,
    isEditMode,
    invoiceId: id,
  };
};

export default useCreateInvoice;
