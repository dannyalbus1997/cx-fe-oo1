"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type {
  CreateInvoiceFormValues,
  ClientDetails,
} from "./create-invoice.interface";
import type { ClientOption } from "./create-invoice.data";
import { MOCK_CLIENT_DATA } from "./create-invoice.data";
import { INVOICES_TABLE_DATA } from "../data/invoices-table.data";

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

interface UseCreateInvoiceOptions {
  invoiceId?: number | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const useCreateInvoice = (options?: UseCreateInvoiceOptions) => {
  const router = useRouter();
  const { invoiceId, onSuccess, onCancel } = options ?? {};
  const isEditMode = invoiceId != null;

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

  // Pre-fill form data in edit mode
  useEffect(() => {
    if (isEditMode && invoiceId) {
      const invoice = INVOICES_TABLE_DATA.find(
        (item) => item.id === invoiceId,
      );
      if (invoice) {
        // Find matching mock client
        const mockClient = Object.values(MOCK_CLIENT_DATA).find(
          (c) => c.fullName === invoice.accountTitle,
        );
        const clientOption: ClientOption | null = mockClient
          ? {
              id: "1",
              fullName: mockClient.fullName,
              email: mockClient.email,
              accountType: mockClient.accountType,
              country: mockClient.country,
              address: mockClient.address,
            }
          : null;

        if (clientOption) {
          setClientDetails({
            fullName: clientOption.fullName,
            email: clientOption.email,
            accountType: clientOption.accountType,
            country: clientOption.country,
            address: clientOption.address,
          });
        }

        methods.reset({
          clientEmail: clientOption,
          invoiceType: invoice.type,
          partnerBank: invoice.partnerBank,
          dueDate: null,
          currency: "GBP", // Defaulting to GBP as it's missing from table data
          amount: invoice.amount,
          referenceNumber: "",
          emailMessage: "",
          description: "",
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode, invoiceId]);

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
    if (onCancel) {
      onCancel();
    } else {
      router.back();
    }
  };

  const handleSubmit = async (data: CreateInvoiceFormValues) => {
    setIsLoading(true);
    try {
      if (isEditMode && invoiceId) {
        // TODO: Replace with actual API call for update
        console.log("Updating invoice:", invoiceId, data);
      } else {
        // TODO: Replace with actual API call for create
        console.log("Creating invoice:", data);
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (onSuccess) {
        onSuccess();
      } else {
        router.back();
      }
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
    invoiceId,
  };
};

export default useCreateInvoice;
