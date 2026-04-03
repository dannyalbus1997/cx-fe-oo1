"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLazyGetDocumentByIdQuery } from "@root/services/app/documents/documents-api";
import type {
  AddDocumentForm,
  AddDocumentPayload,
  ViewDocumentContent,
} from "./add-document-modal";

const IMAGE_EXTENSIONS = /\.(jpe?g|png|gif|webp|bmp)(\?|$)/i;

export function isImageDisplay(url: string, mimeType?: string): boolean {
  if (mimeType?.startsWith("image/")) return true;
  return IMAGE_EXTENSIONS.test(url);
}

export interface UseAddDocumentModalParams {
  open: boolean;
  viewContent?: ViewDocumentContent | null;
  viewEntityId?: string;
  onClose: () => void;
  onSubmit?: (data: AddDocumentPayload) => void | Promise<void>;
  isLoading?: boolean;
}

export function useAddDocumentModal({
  open,
  viewContent = null,
  viewEntityId = "",
  onClose,
  onSubmit,
  isLoading = false,
}: UseAddDocumentModalParams) {
  const isViewMode = Boolean(viewContent);
  const [documentUrl, setDocumentUrl] = useState<string | null>(null);

  const [
    getDocumentById,
    { data: documentUrlData, isFetching: isViewDocumentLoading },
  ] = useLazyGetDocumentByIdQuery();

  useEffect(() => {
    if (!open || !isViewMode || !viewContent?.id || !viewEntityId) {
      setDocumentUrl(null);
      return;
    }
    setDocumentUrl(null);
    getDocumentById({
      id: viewContent.id,
      entityType: "case",
      entityId: viewEntityId,
    });
  }, [open, isViewMode, viewContent?.id, viewEntityId, getDocumentById]);

  useEffect(() => {
    if (documentUrlData?.data?.url) {
      setDocumentUrl(documentUrlData.data.url);
    }
  }, [documentUrlData?.data?.url]);

  const methods = useForm<AddDocumentForm>({
    defaultValues: { fileName: "", file: null, documentType: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset, watch } = methods;
  const selectedFile = watch("file");

  useEffect(() => {
    if (!open) reset({ fileName: "", file: null, documentType: "" });
  }, [open, reset]);

  const handleClose = () => {
    setDocumentUrl(null);
    reset({ fileName: "", file: null, documentType: "" });
    onClose();
  };

  const handleFormSubmit = async (data: AddDocumentForm) => {
    if (!data.file) return;
    try {
      await onSubmit?.({
        file: data.file,
        fileName: data.fileName?.trim() || undefined,
        documentType: data.documentType?.trim() || undefined,
      });
      onClose();
    } catch {
      // Error already shown by parent; keep modal open
    }
  };

  return {
    isViewMode,
    documentUrl,
    isViewDocumentLoading,
    methods,
    selectedFile,
    handleClose,
    handleSubmit,
    handleFormSubmit,
    isLoading,
  };
}
