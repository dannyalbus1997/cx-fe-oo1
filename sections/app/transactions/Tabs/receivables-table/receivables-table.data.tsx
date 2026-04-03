import { CustomTypography } from "@root/components";
import ChipStatus from "@root/components/chips/Chip";
import dayjs from "dayjs";

type ChipType = "default" | "success" | "warning" | "error" | "info" | "inherit";

const statusChipMap: Record<string, { label?: string; type: ChipType }> = {
  pending: { label: "Pending", type: "warning" },
};

const renderChip = (
  value: string,
  map: Record<string, { label?: string; type: ChipType }>,
): JSX.Element => {
  const key = value?.toLowerCase?.() ?? "";
  const config = map[key] ?? { type: "default", label: value };
  return (
    <ChipStatus label={config.label ?? value} type={config.type} size="small" />
  );
};

export const RECEIVABLES_TABLE_COLUMNS: any[] = [
  {
    id: "intgFeeStatus",
    accessorFn: (row: any) => row?.intgFeeStatus,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Status
      </CustomTypography>
    ),
    cell: (info: any) => {
      const value = info.getValue() as string | undefined;
      if (!value) {
        return (
          <CustomTypography
            variant="textXs"
            customStyles={{ color: "grayscale.900" }}
          >
            -
          </CustomTypography>
        );
      }
      return renderChip(value, statusChipMap);
    },
    isSortable: true,
  },
  {
    id: "customer",
    accessorFn: (row: any) => row?.customer,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Customer
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "currencyCode",
    accessorFn: (row: any) => row?.currencyCode,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Currency
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "receivableAmount",
    accessorFn: (row: any) => row?.receivableAmount,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Receivable Amount
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() ?? "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "availableBalance",
    accessorFn: (row: any) => row?.availableBalance,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Available Balance
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() ?? "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },
  {
    id: "feePlanName",
    accessorFn: (row: any) => row?.feePlanName,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Fee Plan
      </CustomTypography>
    ),
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{ color: "grayscale.900" }}
      >
        {info.getValue() || "-"}
      </CustomTypography>
    ),
    isSortable: true,
  },

  {
    id: "createdAt",
    accessorFn: (row: any) => row?.createdAt,
    header: (
      <CustomTypography
        variant="textSm"
        customStyles={{ color: "grayscale.900", fontWeight: 600 }}
      >
        Created At
      </CustomTypography>
    ),
    cell: (info: any) => {
      const value = info.getValue();
      const formatted = value ? dayjs(value).format("DD-MMM-YYYY h:mm A") : "-";
      return (
        <CustomTypography
          variant="textXs"
          customStyles={{ color: "grayscale.900" }}
        >
          {formatted || "-"}
        </CustomTypography>
      );
    },
    isSortable: true,
  },
];

