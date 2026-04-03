"use client";

import { IconButton } from "@mui/material";
import EditTransparentIcon from "@root/assets/common/edit-transparent-icon";
import ViewTransparentIcon from "@root/assets/common/view-transparent-icon";
import { BoxLayout, CustomTypography } from "@root/components";
import ChipStatus from "@root/components/chips/Chip";
import dayjs from "dayjs";
import type { AgreementOfferLetterItem } from "./agreements-interface";

type ChipType =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  unsigned: { label: "Unsigned", type: "warning" },
  signed: { label: "Signed", type: "success" },
};

const renderChip = (value: string): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = statusChipMap[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

export const AGREEMENTS_TABLE_DATA: AgreementOfferLetterItem[] = [
  {
    id: "1",
    createdAt: "27-Nov-2025 10:46 AM",
    status: "Unsigned",
    signedAt: "-",
  },
  {
    id: "2",
    createdAt: "27-Nov-2025 10:46 AM",
    status: "Unsigned",
    signedAt: "-",
  },
  {
    id: "3",
    createdAt: "27-Nov-2025 10:46 AM",
    status: "Signed",
    signedAt: "28-Nov-2025 11:00 AM",
    signatureInfo: {
      status: "Signed ()",
      ipAddress: "101.50.103.91",
      ipLocation: "Pakistan",
      deviceId: "b304f43b0c98a9bd35964616eddb662243168bf",
      signedDateTime: "11-02-2026 10:15 AM",
    },
  },
];

export const AGREEMENTS_TABLE_COLUMNS = (
  onEdit?: (row: AgreementOfferLetterItem) => void,
  onView?: (row: AgreementOfferLetterItem) => void
): any[] => [
    {
      id: "created",
      accessorFn: (row: AgreementOfferLetterItem) => row.createdAt,
      header: "Created",
      cell: (info: any) => (
        <CustomTypography variant="textMd">{dayjs(info.getValue()).format("DD-MMM-YYYY hh:mm A")}</CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "status",
      accessorFn: (row: AgreementOfferLetterItem) => row.status,
      header: "Status",
      cell: (info: any) => renderChip(info.getValue()),
      isSortable: false,
    },
    {
      id: "signedAt",
      accessorFn: (row: AgreementOfferLetterItem) => row.signedAt,
      header: "Signed At",
      cell: (info: any) => (
        <CustomTypography variant="textMd">{dayjs(info.getValue()).format("DD-MMM-YYYY hh:mm A") ?? "-"}</CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "actions",
      accessorFn: (row: AgreementOfferLetterItem) => row,
      header: "Actions",
      cell: (info: any) => {
        const row = info.row.original as AgreementOfferLetterItem;
        const isSigned = row.status.toLowerCase() === "signed";
        return (
          <BoxLayout customStyles={{ display: "flex", justifyContent: "flex-start" }}>
            {isSigned ? (
              <IconButton
                onClick={() => (onView ? onView(row) : undefined)}
                size="small"
                sx={{ padding: "4px" }}
                aria-label="View"
              >
                <ViewTransparentIcon
                  width="20px"
                  height="20px"
                  iconColor="grayscale.700"
                />
              </IconButton>
            ) : (
              <IconButton
                onClick={() => (onEdit ? onEdit(row) : undefined)}
                size="small"
                sx={{ padding: "4px" }}
                aria-label="Edit"
              >
                <EditTransparentIcon
                  width="20px"
                  height="20px"
                  iconColor="grayscale.700"
                />
              </IconButton>
            )}
          </BoxLayout>
        );
      },
      isSortable: false,
    },
  ];
