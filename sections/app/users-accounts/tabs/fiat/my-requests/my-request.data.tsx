import dayjs from "dayjs";
import { ChipStatus } from "@root/components";
import type { MyRequestTableRow } from "./my-request.interface";

const STATUS_TYPE_MAP: Record<string, "success" | "warning" | "error" | "default"> = {
  approved: "success",
  pending: "warning",
  rejected: "error",
};

const getStatusType = (status: string): "success" | "warning" | "error" | "default" => {
  if (!status) return "default";
  return STATUS_TYPE_MAP[status.toLowerCase()] ?? "default";
};

export const MyRequestTableColumns = [
  {
    id: "requestId",
    accessorFn: (row: MyRequestTableRow) => row?.requestId,
    header: "Request ID",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "currency",
    accessorFn: (row: MyRequestTableRow) => row?.currencyCode,
    header: "Currency",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "country",
    accessorFn: (row: MyRequestTableRow) => row?.country,
    header: "Country",
    cell: (info: { getValue: () => string | undefined }) => info.getValue() ?? "-",
    isSortable: false,
  },
  {
    id: "accountStatus",
    accessorFn: (row: MyRequestTableRow) => row.status,
    header: "Account Status",
    cell: ({ row }: { row: { original: MyRequestTableRow } }) => (
      <ChipStatus
        label={row?.original?.status || "-"}
        type={getStatusType(row?.original?.status)}
        shape="fullRounded"
        size="small"
        isCapital
      />
    ),
    isSortable: false,
  },
  {
    id: "createdOn",
    accessorFn: (row: MyRequestTableRow) => row.createdAt,
    header: "Created On",
    cell: (info: { getValue: () => string | undefined }) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM-DD-YYYY h:mm A") : "-";
    },
    isSortable: false,
  },
];

