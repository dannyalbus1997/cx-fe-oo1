import React from "react";
import { IconButton } from "@mui/material";
import Image from "next/image";
import { GBP, EUR } from "@root/images";
import { ViewActionIcon, EditActionIcon, DeleteIcon } from "@root/components/icons";
import { StackLayout, SwitchField, CustomTypography } from "@root/components";
import type { AccountCellAccount, PaymentsListTableDataItem } from "./payments-list-table.interface";
import dayjs from "dayjs";

const flagKey = (currencyCode?: string | null, account?: AccountCellAccount | null) =>
  currencyCode ? (currencyCode === "EUR" ? "EU" : "UK") : (account?.flag ?? "UK");

const renderAccountCell = (account: AccountCellAccount | null | undefined, currencyCode?: string | null) => {
  const key = flagKey(currencyCode, account);
  const img = key === "UK" ? GBP : EUR;
  return (
    <StackLayout direction="row" spacing={1} alignItems="center">
      <Image src={img} alt={key} width={30} height={30} style={{ borderRadius: "50%" }} />
      <StackLayout spacing={0.5}>
        <CustomTypography variant="textSm" color="primary.main">{account?.iban?.trim() || "N/A"}</CustomTypography>
        <CustomTypography variant="textXs" color="grayscale.500">{account?.bic?.trim() || "N/A"}</CustomTypography>
      </StackLayout>
    </StackLayout>
  );
};

export const renderActiveToggle = (
  isActive: boolean,
  row: PaymentsListTableDataItem,
  handleToggleActive?: (id: number | string, newValue: boolean) => void
) => (
  <SwitchField checked={isActive} onChange={(e) => handleToggleActive?.(row.id, e.target.checked)} label="" />
);

const iconBtn = (onClick: () => void, icon: React.ReactNode, sx: object, ariaLabel?: string) => (
  <IconButton size="small" onClick={(e) => { e.stopPropagation(); onClick(); }} sx={sx} aria-label={ariaLabel}>{icon}</IconButton>
);
export const renderActions = (
  id: string | number,
  onView?: (id: string | number, row?: PaymentsListTableDataItem) => void,
  onEdit?: (id: string | number, row?: PaymentsListTableDataItem) => void,
  onDelete?: (id: string | number) => void,
  row?: PaymentsListTableDataItem
) => (
  <StackLayout direction="row" flexWrap="nowrap">
    {iconBtn(() => onView?.(id, row), <ViewActionIcon width="18px" height="18px" />, { color: "grayscale.600" })}
    {iconBtn(() => onEdit?.(id, row), <EditActionIcon width="18px" height="18px" />, { color: "grayscale.600" })}
    {iconBtn(() => onDelete?.(id), <DeleteIcon width="18px" height="18px" iconColor="grayscale.500" />, { color: "common.black" }, "delete scheduled payment")}
  </StackLayout>
);

const formatDate = (v?: any) => (v ? dayjs(v).format("DD MMM YYYY") : undefined);
const formatTime = (v?: any) => {
  if (!v) return undefined;
  const p = String(v).includes("T") ? dayjs(v) : dayjs(v, ["HH:mm:ss", "HH:mm"], true);
  return p.isValid() ? p.format("hh:mm A") : undefined;
};

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_SHORT: Record<string, string> = { Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu", Friday: "Fri", Saturday: "Sat", Sunday: "Sun" };
const ID_TO_DAY: Record<string, string> = { "1": "Monday", "2": "Tuesday", "3": "Wednesday", "4": "Thursday", "5": "Friday", "6": "Saturday", "7": "Sunday" };

const ordinal = (n: number) => n + ((n % 100 >= 11 && n % 100 <= 13) ? "th" : (["th", "st", "nd", "rd"][n % 10] || "th"));

const formatMonthlyDay = (transferDays?: any[] | null): string | undefined => {
  if (!Array.isArray(transferDays) || transferDays.length === 0) return undefined;
  const raw = transferDays[0];
  const d = typeof raw === "number" ? raw : parseInt(String(raw?.id ?? raw?._id ?? raw), 10);
  return !Number.isNaN(d) && d >= 1 && d <= 31 ? `${ordinal(d)} of every month` : undefined;
};

const formatTransferDays = (transferDays?: any[] | null): string | undefined => {
  if (!Array.isArray(transferDays) || transferDays.length === 0) return undefined;
  const names = transferDays.map((d: any) => ID_TO_DAY[String(d?.id ?? d?._id ?? d)] ?? (typeof d === "string" ? d : d?.label ?? "")).filter(Boolean);
  const ordered = DAY_ORDER.filter((d) => names.includes(d));
  return ordered.length ? ordered.map((d) => DAY_SHORT[d] ?? d.slice(0, 3)).join(", ") : undefined;
};

const effectivePeriodSecondLine = (r: any) => {
  const timeStr = formatTime(r.transferTime);
  const prefix = timeStr ? `At ${timeStr}` : "";
  if (r.paymentFrequency === "Monthly") return [prefix, formatMonthlyDay(r.transferDays)].filter(Boolean).join(", ");
  if (r.paymentFrequency === "Weekly") return [prefix, formatTransferDays(r.transferDays)].filter(Boolean).join(". ");
  if (r.paymentFrequency === "Daily") return [prefix, "Every day"].filter(Boolean).join(", ");
  return prefix;
};

export const getPaymentsListTableColumns = (columnParams: {
  handleToggleActive?: (id: number | string, newValue: boolean) => void;
  handleView?: (id: string | number, row?: PaymentsListTableDataItem) => void;
  handleEdit?: (id: string | number, row?: PaymentsListTableDataItem) => void;
  handleDeleteClick?: (id: string | number) => void;
  getCurrencyCodeForFlag?: (row: PaymentsListTableDataItem) => string | null;
}): any => {
  const { handleToggleActive, handleView, handleEdit, handleDeleteClick, getCurrencyCodeForFlag } = columnParams;
  const row = (info: any) => info.row.original;
  const cur = (info: any) => row(info)?.paymentDetails?.currencyCode;
  const curForFlag = (info: any) =>
    (getCurrencyCodeForFlag ? getCurrencyCodeForFlag(row(info)) : null) ?? cur(info);

  return [
    { id: "scheduleName", accessorFn: (r: PaymentsListTableDataItem) => r?.name, header: "Schedule Name", isSortable: false, cell: (info: any) => <CustomTypography variant="textSm" color="primary.main">{info.getValue() ?? "N/A"}</CustomTypography> },
    { id: "fromAccount", accessorFn: (r: PaymentsListTableDataItem) => r.fromAccount, header: "From Account", isSortable: false, cell: (info: any) => renderAccountCell(info.getValue(), curForFlag(info)) },
    { id: "beneficiaryName", accessorFn: (r: PaymentsListTableDataItem) => r?.beneficiaryAccount?.friendlyName, header: "Beneficiary Name", isSortable: false, cell: (info: any) => <CustomTypography variant="textSm" color="primary.main">{info.getValue() ?? "N/A"}</CustomTypography> },
    { id: "beneficiaryAccount", accessorFn: (r: PaymentsListTableDataItem) => r.beneficiaryAccount, header: "Beneficiary Account", isSortable: false, cell: (info: any) => renderAccountCell(info.getValue(), curForFlag(info)) },
    { id: "amount", accessorFn: (r: PaymentsListTableDataItem) => r, header: "Amount", isSortable: false, cell: (info: any) => <CustomTypography variant="textSm" color="primary.main">{(cur(info) === "GBP" ? "£" : "€")}{row(info)?.paymentDetails?.amount ?? "-"}</CustomTypography> },
    {
      id: "transferMethod",
      accessorFn: (r: PaymentsListTableDataItem) => r?.transferMethod?.name ?? r?.transferMethod?.slug ?? r?.transferMethodName,
      header: "Transfer Method",
      isSortable: false,
      cell: (info: any) => <CustomTypography variant="textSm" color="primary.main">{info.getValue() ?? "N/A"}</CustomTypography>,
    },
    { id: "paymentFrequency", accessorFn: (r: PaymentsListTableDataItem) => r.paymentFrequency, header: "Payment Frequency", isSortable: false, cell: (info: any) => <CustomTypography variant="textSm" color="primary.main">{info.getValue() ?? ""}</CustomTypography> },
    {
      id: "effectivePeriod",
      accessorFn: (r: PaymentsListTableDataItem) => r.effectivePeriod,
      header: "Effective Period",
      isSortable: false,
      cell: (info: any) => {
        const r = row(info);
        const line2 = effectivePeriodSecondLine(r);
        return (
          <StackLayout spacing={0.5}>
            <CustomTypography variant="textSm" color="primary.main">{(formatDate(r.startDate) ?? "-") + " - " + (formatDate(r.endDate) ?? "-")}</CustomTypography>
            {line2 && <CustomTypography variant="textXs" color="grayscale.500">{line2}</CustomTypography>}
          </StackLayout>
        );
      },
    },
    { id: "active", accessorFn: (r: PaymentsListTableDataItem) => r.isActive, header: "Active", isSortable: false, cell: (info: any) => renderActiveToggle(info.getValue(), row(info), handleToggleActive) },
    { id: "actions", accessorFn: (r: PaymentsListTableDataItem) => r.id, header: "Actions", isSortable: false, cell: (info: any) => renderActions(row(info)?.id, handleView, handleEdit, handleDeleteClick, row(info)) },
  ];
};
