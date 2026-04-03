"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import type React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  defaultFormValues,
  validationSchema,
} from "./upload-document-modal.data";
import type { UploadDocumentModalProps } from "./upload-document-modal.interface";

export const useUploadDocumentModal = (props: UploadDocumentModalProps) => {
  const {  onClose } = props;
  const methods = useForm<{ document: File | null }>({
    resolver: yupResolver(validationSchema),
    defaultValues: defaultFormValues,
    mode: "onChange",
  });

  const { setValue, trigger, reset } = methods;
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { handleSubmit } = methods;

  const handleFormSubmit = handleSubmit(async () => {
    await handleSubmitUpload();
  });

  const handleFileSelect = (file: File | null) => {
    if (file) {
      setUploadedFile(file);
      setValue("document", file, { shouldValidate: true });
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
    const file = event.target.files?.[0] ?? null;
    handleFileSelect(file);
    event.target.value = "";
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
    const file = event.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
    setValue("document", null, { shouldValidate: true });
  };

  const handleSubmitUpload = async () => {
    if (!uploadedFile) return;
    setValue("document", uploadedFile, { shouldValidate: true });
    const isValid = await trigger("document");
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      // TODO: integrate with documents API when ready (e.g. formData.append("entityId", transactionId))
      await new Promise((r) => setTimeout(r, 500));
      reset(defaultFormValues);
      setUploadedFile(null);
      setUploadProgress(0);
      onClose?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFileFormat = (file: File): string => {
    if (file.type.includes("pdf")) return "PDF";
    if (file.type.includes("png")) return "PNG";
    if (file.type.includes("jpeg") || file.type.includes("jpg")) return "JPG";
    return file.name.split(".").pop()?.toUpperCase() ?? "Unknown";
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return {
    methods,
    handleFormSubmit,
    isSubmitting,
    uploadedFile,
    uploadProgress,
    isDragging,
    handleFileChange,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleRemoveFile,
    getFileFormat,
    formatFileSize,
  };
};
