"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  defaultFormValues,
  validationSchema,
} from "./add-document.data";
import { useCreateDocumentMutation } from "@root/services/app/documents/documents-api";

export interface UseAddDocumentProps {
  onClose?: () => void;
  /**
   * If not provided, we'll default to the selected file's format (PDF/PNG/JPG).
   */
  documentType?: string;
}

export const useAddDocument = (props: UseAddDocumentProps = {}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const transactionId = searchParams.get("transactionId");
  const methods = useForm<any>({
    resolver: yupResolver(validationSchema),
    defaultValues: defaultFormValues,
    mode: "onChange",
  });

  const { setValue, trigger, reset } = methods;
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [postDocument, { isLoading: isPostingDocument }] =
    useCreateDocumentMutation();

  const { handleSubmit } = methods;

  const handleFormSubmit = handleSubmit(async () => {
    await handleSubmitUpload();
  });

  const handleFileSelect = (file: File | null) => {
    if (file) {
      setUploadedFile(file);
      // Keep RHF in-sync so validation works even if we submit via modal accept button.
      setValue("document", file as any, { shouldValidate: true });
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    handleFileSelect(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
    setValue("document", null as any, { shouldValidate: true });
  };

  const handleSubmitUpload = async () => {
    if (uploadedFile) {
      setValue("document", uploadedFile as any, { shouldValidate: true });
      const isValid = await trigger("document");
      if (!isValid) return;
      if (!transactionId) return;

      const formData = new FormData();

      formData.append("files", uploadedFile);
      formData.append("entityType", "transaction");
      formData.append("id", transactionId);
      formData.append("documentType", props.documentType ?? getFileFormat(uploadedFile));

      await postDocument(formData).unwrap();


      router.refresh();
      props.onClose?.();
      reset(defaultFormValues);
      setUploadedFile(null);
      setUploadProgress(0);
    }
  };

  const getFileFormat = (file: File) => {
    if (file.type.includes("pdf")) return "PDF";
    if (file.type.includes("png")) return "PNG";
    if (file.type.includes("jpeg") || file.type.includes("jpg")) return "JPG";
    return file.name.split(".").pop()?.toUpperCase() || "Unknown";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return {
    handleSubmitUpload,
    isPostingDocument,
    handleFormSubmit,
    handleFileChange,
    handleRemoveFile,
    handleDragLeave,
    uploadProgress,
    handleDragOver,
    formatFileSize,
    getFileFormat,
    handleSubmit,
    uploadedFile,
    isDragging,
    handleDrop,
    methods,
    router,
  };
};
