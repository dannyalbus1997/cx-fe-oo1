"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import { Box, Chip, Typography } from "@mui/material";
import { useWatch } from "react-hook-form";
import {
  CustomModal,
  FormProvider,
  RHFRadioGroup,
  RHFTextField,
  SearchableSelect,
} from "@root/components";
import { useGetUsersQuery } from "@root/services/app/settings/users/users-api";
import {
  statusOptions,
  assignToOptions,
  complianceStatusOptions,
  applicationTypeOptions,
  sumsubStatusOptions,
  sumsubRequiredActionOptions,
  REJECTION_REASON_OPTIONS,
  REJECTION_REASON_DEFAULT,
  type RejectionReasonPayload,
} from "../data/application-review.data";

const REJECTION_CATEGORY_LABELS: Record<keyof RejectionReasonPayload, string> = {
  fraud: "Fraud",
  finance: "Finance",
  regulation: "Regulation",
  abuse: "Abuse",
};

interface UpdateSumsubStatusContentProps {
  methods: any;
}

const UpdateSumsubStatusContent: React.FC<UpdateSumsubStatusContentProps> = ({
  methods,
}) => {
  const selectedStatus = useWatch({
    control: methods.control,
    name: "status",
  });
  const reason = useWatch({
    control: methods.control,
    name: "reason",
  }) as RejectionReasonPayload | undefined;

  const isRejected = selectedStatus?.label === "Rejected";
  const isReverificationRequired =
    selectedStatus?.label === "Re-verification Required";

  // Clear action when status changes away from "Re-verification Required"
  useEffect(() => {
    if (!isReverificationRequired) {
      methods.setValue("action", "");
    }
  }, [isReverificationRequired, methods]);

  // Clear rejection reason when status changes away from "Rejected"
  useEffect(() => {
    if (!isRejected) {
      methods.setValue("reason", REJECTION_REASON_DEFAULT);
    }
  }, [isRejected, methods]);

  const toggleRejectionReason = useCallback(
    (category: keyof RejectionReasonPayload, value: string) => {
      const current = (reason ?? REJECTION_REASON_DEFAULT) as RejectionReasonPayload;
      const arr = current[category] ?? [];
      const isCurrentlySelected = arr.includes(value);
      // Single selection per category: set to [value] or clear
      const nextArr = isCurrentlySelected ? [] : [value];
      methods.setValue("reason", { ...current, [category]: nextArr });
    },
    [reason, methods]
  );

  const resetRejectionReasons = useCallback(() => {
    methods.setValue("reason", REJECTION_REASON_DEFAULT);
  }, [methods]);

  const isReasonSelected = useCallback(
    (category: keyof RejectionReasonPayload, value: string) => {
      const arr = reason?.[category] ?? [];
      return arr.includes(value);
    },
    [reason]
  );

  // Transform action options to match RHFRadioGroup format
  const actionOptions = sumsubRequiredActionOptions.map((option) => ({
    value: option._id,
    label: option.label,
  }));

  const optionsByCategory = REJECTION_REASON_OPTIONS.reduce(
    (acc, opt) => {
      if (!acc[opt.category]) acc[opt.category] = [];
      acc[opt.category].push(opt);
      return acc;
    },
    {} as Record<keyof RejectionReasonPayload, typeof REJECTION_REASON_OPTIONS>
  );

  return (
    <>
      <SearchableSelect
        name="status"
        label="Status"
        placeholder="Select status"
        options={sumsubStatusOptions}
        getOptionLabel={(option) => option?.label}
      />

      {isReverificationRequired && (
        <RHFRadioGroup
          name="action"
          options={actionOptions}
          row={false}
        />
      )}

      {isRejected && (
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={600}>
              Specify rejection reasons
            </Typography>
            <Typography
              component="button"
              type="button"
              variant="caption"
              onClick={resetRejectionReasons}
              sx={{
                border: "none",
                background: "none",
                cursor: "pointer",
                color: "primary.main",
                textDecoration: "underline",
              }}
            >
              Reset all
            </Typography>
          </Box>
          {(Object.keys(REJECTION_CATEGORY_LABELS) as (keyof RejectionReasonPayload)[]).map(
            (category) => {
              const options = optionsByCategory[category];
              if (!options?.length) return null;
              return (
                <Box key={category} sx={{ mb: 2 }}>
                  <Typography variant="textSmMedium" color="primary.main" sx={{ display: "block", mb: 1 }}>
                    {REJECTION_CATEGORY_LABELS[category]}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {options.map((opt) => {
                      const selected = isReasonSelected(category, opt.value);
                      const categoryHasSelection = (reason?.[category] ?? []).length > 0;
                      const disabled = categoryHasSelection && !selected;
                      return (
                        <Chip
                          key={opt.value}
                          label={opt.label}
                          onClick={() => !disabled && toggleRejectionReason(category, opt.value)}
                          disabled={disabled}
                          variant={selected ? "filled" : "outlined"}
                          color={selected ? "error" : "default"}
                          size="small"
                          sx={{
                            borderRadius: "5px",
                            ...(selected
                              ? {
                                  backgroundColor: "primary.main",
                                  color: "primary.contrastText",
                                  borderWidth: 1,
                                  borderStyle: "solid",
                                  borderColor: "primary.main",
                                  "&:hover": {
                                    backgroundColor: "primary.main",
                                    borderColor: "primary.main",
                                  },
                                }
                              : {
                                  borderColor: "grey.400",
                                  color: "text.secondary",
                                  backgroundColor: "transparent",
                                  "&:hover": {
                                    backgroundColor: "none",
                                    borderColor: "grey.500",
                                  },
                                  ...(disabled && {
                                    opacity: 0.5,
                                    cursor: "not-allowed",
                                  }),
                                }),
                          }}
                        />
                      );
                    })}
                  </Box>
                </Box>
              );
            }
          )}
        </Box>
      )}

      <RHFTextField
        name="reasonForChange"
        label={
          isReverificationRequired
            ? "Description"
            : isRejected
            ? "Internal note (optional)"
            : "Reason For Change"
        }
        placeholder={
          isRejected
            ? "Internal note will appear after selection of rejection reasons"
            : "Enter reason"
        }
        multiline
        rows={4}
        fullWidth
      />
    </>
  );
};

interface UnifiedModalProps {
  open: boolean;
  onClose: () => void;
  modalType: string;
  modalConfig: any;
  onAccept: () => void;
  isLoading?: boolean;
}

const UnifiedModal: React.FC<UnifiedModalProps> = ({
  open,
  onClose,
  modalType,
  modalConfig,
  onAccept,
  isLoading = false,
}) => {
  if (!modalConfig) return null;

  const shouldFetchAssignToUsers = open && modalType === "assignTo";

  const {
    data: usersResponse,
    isLoading: isUsersLoading,
    isFetching: isUsersFetching,
  } = useGetUsersQuery(
    {
      params: {
        limit: 10,
        offset: 0,
        applicationType: "ADMIN_APP",
        meta: false,
      },
    },
    {
      skip: !shouldFetchAssignToUsers,
      refetchOnMountOrArgChange: true,
    },
  );

  const assignToUsersOptions = useMemo(() => {
    const records = usersResponse?.data?.records;
    if (!Array.isArray(records) || records.length === 0) return assignToOptions;

    return records
      .filter((u: any) => u?.id)
      .map((u: any) => {
        const fullName = `${u?.firstName ?? ""} ${u?.lastName ?? ""}`.trim();
        return {
          _id: u.id,
          label: fullName || u?.email || u.id,
          raw: u,
        };
      });
  }, [usersResponse]);

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={modalConfig.title}
      acceptText="Confirm"
      rejectText="Cancel"
      onAccept={onAccept}
      isSubmitButton
      isLoading={isLoading}
      maxWidth="sm"
    >
      <FormProvider
        methods={modalConfig.methods}
        onSubmit={modalConfig.handleSubmit(modalConfig.onSubmit as any)}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {modalType === "changeStatus" && (
            <>
              <SearchableSelect
                name="status"
                label="Status"
                placeholder="Select status"
                options={statusOptions}
                getOptionLabel={(option) => option?.label}
              />
              <RHFTextField
                name="reasonForUpdate"
                label="Reason For Update"
                placeholder="Enter reason"
                multiline
                rows={4}
                fullWidth
              />
            </>
          )}
          {modalType === "assignTo" && (
            <>
              <SearchableSelect
                name="assignTo"
                label="Assign To"
                placeholder="Select"
                options={isUsersLoading || isUsersFetching ? [] : assignToUsersOptions}
                noOptionsText={
                  isUsersLoading || isUsersFetching ? "Loading..." : "Nothing in the List"
                }
                getOptionLabel={(option) => option?.label}
              />
              <RHFTextField
                name="reasonForChange"
                label="Reason For Change"
                placeholder="Enter reason"
                multiline
                rows={4}
                fullWidth
              />
            </>
          )}
          {modalType === "updateComplianceStatus" && (
            <>
              <SearchableSelect
                name="status"
                label="Status"
                placeholder="Select"
                options={complianceStatusOptions}
                getOptionLabel={(option) => option?.label}
              />
              <RHFTextField
                name="reasonForChange"
                label="Reason For Change"
                placeholder="Enter reason"
                multiline
                rows={4}
                fullWidth
              />
            </>
          )}
          {modalType === "changeType" && (
            <>
              <SearchableSelect
                name="status"
                label="Status"
                placeholder="Select status"
                options={applicationTypeOptions}
                getOptionLabel={(option) => option?.label}
              />
              <RHFTextField
                name="reasonForUpdate"
                label="Reason For Update"
                placeholder="Enter reason"
                multiline
                rows={4}
                fullWidth
              />
            </>
          )}
          {modalType === "updateSumsubStatus" && (
            <UpdateSumsubStatusContent methods={modalConfig.methods} />
          )}
        </Box>
      </FormProvider>
    </CustomModal>
  );
};

export default UnifiedModal;
