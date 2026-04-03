"use client";

import dayjs from "dayjs";
import { Box } from "@mui/material";
import { ChipStatus, DeleteIcon, TruncateText } from "@root/components";
import {
  mapSumsubStatusToVerificationStatus,
  verificationConfig,
} from "@root/sections/app/settings/Tabs/profile/profile-data";
import Link from "next/link";

const SUMSUB_BASE_URL = "https://cockpit.sumsub.com/checkus/applicant";
const SUMSUB_CLIENT_ID = "cosmonyx.co";

const getSumsubApplicantBasicInfoUrl = (applicantId: string) => {
  return `${SUMSUB_BASE_URL}/${applicantId}/basicInfo?clientId=${SUMSUB_CLIENT_ID}`;
};

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const getReviewStatusChipType = (value: string): ChipType => {
  const raw = value?.toString?.().trim?.() ?? "";
  if (!raw || raw === "-") return "default";

  // 1) If backend returns Sumsub-style status keys (snake_case), map -> human label.
  // Example: "under_review" -> "Under Review"
  let statusLabel = raw;
  if (raw.includes("_")) {
    statusLabel =
      mapSumsubStatusToVerificationStatus(raw as any)?.toString?.() ?? raw;
  }

  // 2) Reuse existing config (single source of truth) to resolve chipType.
  // Convert keys case-insensitively.
  const configKey = Object.keys(verificationConfig).find(
    (k) => k.toLowerCase() === statusLabel.toLowerCase(),
  );
  const chipTypeFromConfig = configKey
    ? verificationConfig[configKey]?.chipType
    : undefined;
  if (chipTypeFromConfig) return chipTypeFromConfig as ChipType;

  // 3) Fallback heuristics (for any unexpected backend values)
  const v = raw.toLowerCase();
  if (/(approved|completed|accepted|success|verified)/.test(v))
    return "success";
  if (
    /(action required|documents required|reverification required|reverification|rejected|declined|deny|failed|timeout|error)/.test(
      v,
    )
  )
    return "error";
  if (
    /(pending|under review|in progress|processing|not started|review|required|awaiting)/.test(
      v,
    )
  )
    return "warning";
  if (/(screening|info)/.test(v)) return "info";

  return "default";
};

export const getAssociatedPartiesColumns = (onDelete?: (id: string) => void) =>
  // Pass onDelete callback to handle delete icon click
  [
    {
      id: "applicantId",
      accessorFn: (row: any) => row.applicantId || "-",
      header: "Id",
      cell: (info: { getValue: () => unknown }) => {
        const applicantId = info.getValue() as string;

        if (!applicantId || applicantId === "-") return "-";

        const url = getSumsubApplicantBasicInfoUrl(applicantId);

        return (
          <Link style={{ textDecoration: "none" }} href={url}>
            {applicantId}
          </Link>
        );
      },
      isSortable: true,
    },
    {
      id: "fullName",
      accessorFn: (row: any) => {
        const first = row.firstName ?? row.first_name ?? row.name ?? "";
        const last = row.lastName ?? row.last_name ?? "";
        const fullName = `${first} ${last}`.trim();
        return fullName || "-";
      },
      header: "Full Name",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "dateOfBirth",
      accessorFn: (row: any) => {
        if (!row.dob) return "-";
        const formatted = dayjs(row.dob).format("DD-MM-YYYY");
        return formatted === "Invalid Date" ? "-" : formatted;
      },
      header: "Date of Birth",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "email",
      accessorFn: (row: any) => row.email || "-",
      header: "Email",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "reviewStatus",
      accessorFn: (row: any) => row.reviewStatus || "-",
      header: "Status",
      cell: (info: { getValue: () => unknown }) => {
        const value = info.getValue() as string;
        if (!value || value === "-") return "-";
        return (
          <ChipStatus
            label={value}
            type={getReviewStatusChipType(value)}
            size="small"
          />
        );
      },
      isSortable: true,
    },
    {
      id: "phone",
      accessorFn: (row: any) => row.phone || "-",
      header: "Phone",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "nationality",
      accessorFn: (row: any) => row.nationality || "-",
      header: "Nationality",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "designation",
      accessorFn: (row: any) => row.types || "-",
      header: "Designation",
      cell: (info: { getValue: () => unknown }) => {
        const value = info.getValue();
        if (Array.isArray(value)) return value.join(", ");
        return value ? String(value) : "-";
      },
      isSortable: true,
    },
    {
      id: "share",
      accessorFn: (row: any) => row.shareSize || "-",
      header: "Share",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "address",
      accessorFn: (row: any) => {
        const parts = [
          row.street,
          row.subStreet,
          row.town,
          row.state,
          row.postcode,
        ].filter((part) => part && part !== "undefined");
        const address = parts.join(", ");
        return address || "-";
      },
      header: "Address",
      cell: (info: any) => {
        const fullAddress = info.getValue() as string;

        if (!fullAddress || fullAddress === "-") return "-";

        return (
          <TruncateText
            text={fullAddress}
            size={20}
            isCapital={false}
            customTooltipProps={{
              placement: "bottom",
              arrow: true,
              slotProps: {
                tooltip: {
                  sx: {
                    maxWidth: 300,
                    maxHeight: 150,
                    overflowY: "auto",
                    whiteSpace: "normal",
                  },
                },
              },
            }}
          />
        );
      },
      isSortable: true,
    },
    {
      id: "country",
      accessorFn: (row: any) => row.country || "-",
      header: "Country",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },
    {
      id: "occupation",
      accessorFn: (row: any) => row.occupationTitle || "-",
      header: "Occupation",
      cell: (info: { getValue: () => unknown }) => info.getValue() as string,
      isSortable: true,
    },

    {
      id: "action",
      accessorFn: (row: any) => row,
      header: "Action",
      cell: (info: any) => {
        const row = info.getValue();
        const partyId = row?.beneficiaryId;
        return (
          <Box
            sx={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (partyId && onDelete) {
                onDelete(partyId);
              }
            }}
          >
            <DeleteIcon width="20px" height="20px" />
          </Box>
        );
      },
      isSortable: false,
    },
  ];
