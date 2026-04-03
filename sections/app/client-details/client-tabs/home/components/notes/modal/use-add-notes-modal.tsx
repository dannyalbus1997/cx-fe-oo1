"use client";

import { useEffect, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { usePostCompanyNotesMutation } from "@root/services/app/companies/companies.api";
import type { AddNoteForm, UseAddNoteModalProps, ViewNoteContent } from "./add-notes-modal.interface";

export type { ViewNoteContent, AddNoteForm };

export const useAddNoteModal = ({
  open,
  companyId,
  onSuccess,
  viewContent = null,
}: UseAddNoteModalProps) => {
  const searchParams = useSearchParams();
  const [postCompanyNotes, { isLoading }] = usePostCompanyNotesMutation();

  const methods = useForm<AddNoteForm>({
    defaultValues: { note: "" },
    mode: "onChange",
  });

  const { handleSubmit, reset, setValue } = methods;

  const isViewMode = useMemo(() => Boolean(viewContent), [viewContent]);
  const finalCompanyId = useMemo(
    () => companyId || searchParams.get("clientId"),
    [companyId, searchParams]
  );

  useEffect(() => {
    if (!open) {
      reset({ note: "" });
      return;
    }
    if (isViewMode && viewContent?.note) {
      setValue("note", viewContent.note);
    } else {
      reset({ note: "" });
    }
  }, [open, isViewMode, viewContent?.note, setValue, reset]);

  const handleClose = useCallback(
    (onClose: () => void) => {
      reset({ note: "" });
      onClose();
    },
    [reset]
  );

  const handleFormSubmit = useCallback(
    async (data: AddNoteForm, onClose: () => void) => {
      if (!finalCompanyId) {
        toast.error("Company ID is required");
        return;
      }

      try {
        const response = await postCompanyNotes({
          companyId: finalCompanyId,
          note: data.note,
        }).unwrap();

        toast.success(response?.message || "Note added successfully");
        reset({ note: "" });
        onClose();
        onSuccess?.();
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to add note. Please try again.");
      }
    },
    [finalCompanyId, postCompanyNotes, onSuccess, reset]
  );

  return {
    methods,
    isViewMode,
    isLoading,
    handleSubmit,
    handleClose,
    handleFormSubmit,
  };
};


