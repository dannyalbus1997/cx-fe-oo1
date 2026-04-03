import { Avatar } from "@mui/material";
import dayjs from "dayjs";
import { GBP, EUR } from "@root/images";
import { BoxLayout, CustomTypography, StackLayout } from "@root/components";
import type {
  DeductionDetailsDataI,
  DeductionDetailsColumnsProps,
} from "./deduction-details.interface";

const getFlagImage = (currencyCode?: string): string => {
  if (currencyCode === "GBP") return GBP.src;
  if (currencyCode === "EUR") return EUR.src;
  return GBP.src;
};

export const DeductionDetailsColumns = ({
  currentPage = 1,
  pageSize = 10,
}: DeductionDetailsColumnsProps = {}) => {
  return [
    {
      id: "srNo",
      accessorFn: () => "",
      header: "Sr.No",
      cell: (info: any) => {
        const index = info.row.index;
        const srNo = (currentPage - 1) * pageSize + index + 1;
        return (
          <CustomTypography variant="textMd">{srNo}</CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "account",
      accessorFn: (row: DeductionDetailsDataI) => row,
      header: "Account",
      cell: (info: any) => {
        const currencyCode = info?.row?.original?.currencyCode;
        return (
          <StackLayout
            direction={"row"}
            spacing={2}
            alignItems={"center"}
            flexWrap={"no-wrap"}
          >
            <Avatar src={getFlagImage(currencyCode)} alt={currencyCode} />
            <BoxLayout>
              <CustomTypography>
                {info?.row?.original?.account}
              </CustomTypography>
              <CustomTypography>
                {info?.row?.original?.accountSubDetails}
              </CustomTypography>
            </BoxLayout>
          </StackLayout>
        );
      },
      isSortable: false,
    },
    {
      id: "name",
      accessorFn: (row: DeductionDetailsDataI) => row?.name,
      header: "Name",
      cell: (info: any) => (
        <CustomTypography variant="textMd">
          {info?.getValue() || "-"}
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "amount",
      accessorFn: (row: DeductionDetailsDataI) => row?.amount,
      header: "Amount",
      cell: (info: any) => {
        const row = info?.row?.original as DeductionDetailsDataI;
        const amount = row?.amount;
        const code =
          row?.currencyCode === "GBP"
            ? "£"
            : row?.currencyCode === "EUR"
              ? "€"
              : (row?.currencyCode ?? "");
        return (
          <CustomTypography fontWeight={600}>
            {amount != null ? `${code}${Number(amount).toFixed(2)}` : "-"}
          </CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "deductionDate",
      accessorFn: (row: DeductionDetailsDataI) => row?.deductionDate,
      header: "Deduction Date",
      cell: (info: any) => (
        <CustomTypography>
          {info?.getValue()
            ? dayjs(info.getValue()).format("DD-MMM-YYYY h:mm A")
            : "-"}
        </CustomTypography>
      ),
      isSortable: false,
    },
  ];
};
