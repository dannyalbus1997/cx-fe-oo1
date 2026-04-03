import dayjs from "dayjs";
import { ChipStatus } from "@root/components";
import type { MyCryptoRequestTableRow } from "./my-crypto-request.interface";

const STATUS_TYPE_MAP: Record<string, "success" | "warning" | "error" | "default"> = {
  approved: "success",
  pending: "warning",
  rejected: "error",
};

const getStatusType = (status: string): "success" | "warning" | "error" | "default" => {
  if (!status) return "default";
  return STATUS_TYPE_MAP[status.toLowerCase()] ?? "default";
};

export const MyCryptoRequestTableColumns = [

  {
    id: "requestId",
    accessorFn: (row: MyCryptoRequestTableRow) => row?.requestId,
    header: "Request ID",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  
  {
    id: "currency",
    accessorFn: (row: MyCryptoRequestTableRow) => row?.currencyCode,
    header: "Currency",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "country",
    accessorFn: (row: MyCryptoRequestTableRow) => row?.country,
    header: "Country",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "accountStatus",
    accessorFn: (row: MyCryptoRequestTableRow) => row.walletStatus,
    header: "Account Status",
    cell: ({ row }: { row: { original: MyCryptoRequestTableRow } }) => (
      <ChipStatus
        label={row?.original?.walletStatus || "-"}
        type={getStatusType(row?.original?.walletStatus)}
        shape="fullRounded"
        size="small"
        isCapital
      />
    ),
    isSortable: false,
  },
  {
    id: "createdOn",
    accessorFn: (row: MyCryptoRequestTableRow) => row.submittedOn,
    header: "Created On",
    cell: (info: { getValue: () => string | undefined }) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM-DD-YYYY h:mm A") : "-";
    },
    isSortable: false,
  },
];

