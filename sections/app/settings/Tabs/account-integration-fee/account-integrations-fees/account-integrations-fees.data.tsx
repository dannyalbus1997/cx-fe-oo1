import { IconButton } from "@mui/material";
import ViewTransparentIcon from "@root/assets/common/view-transparent-icon";
import EditTransparentIcon from "@root/assets/common/edit-transparent-icon";
import { BoxLayout, CustomTypography, SwitchField } from "@root/components";
import type {
  AccountIntegrationFeeData,
  AccountIntegrationsFeesColumnsProps,
} from "../account-integration-fees.interface";
import Link from "next/link";
import { paths } from "@root/path";
import { otherDateFormat } from "@root/utils";

export const AccountIntegrationsFeesColumns = ({
  handleStatusToggle,
  handleView,
  handleEdit,
  currentPage = 1,
  pageSize = 10,
}: AccountIntegrationsFeesColumnsProps) => {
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
      id: "feePlanName",
      accessorFn: (row: AccountIntegrationFeeData) => row?.name ?? "-",
      header: "Fee Plan Name",
      cell: (info: any) => {
        return <CustomTypography>{info?.getValue()}</CustomTypography>;
      },
      isSortable: false,
    },
    {
      id: "createdAt",
      accessorFn: (row: AccountIntegrationFeeData) => row?.createdAt,
      header: "Created At",
      cell: (info: any) => {
        const value = info?.getValue();
        const formatted = value
          ? otherDateFormat(value, "DD-MMM-YYYY h:mm A") ?? "-"
          : "-";
        return (
          <CustomTypography variant="textMd">{formatted}</CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "deductedFrom",
      accessorFn: (row: AccountIntegrationFeeData) => row?.deductedAccountsCount,
      header: "Deducted From",
      cell: (info: any) => {
        const deductedAccountsCount = info?.getValue() ?? 0;
        const isClickable = deductedAccountsCount > 0;
        const text = `${deductedAccountsCount} accounts`;
        return isClickable ? (
          <Link
            href={`${paths?.settings?.DeductionForm}?feePlanId=${info?.row?.original?.id}`}
            style={{ textDecoration: "none", color: "primary.800", cursor: "pointer" }}
          >
            <CustomTypography color="primary.800">{text}</CustomTypography>
          </Link>
        ) : (
          <CustomTypography color="textSecondary">{text}</CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "activeDeactivated",
      accessorFn: (row: AccountIntegrationFeeData) => row?.isActive,
      header: "Active/De-active",
      cell: (info: any) => {
        const feePlan = info.row.original;
        return (
          <SwitchField
            checked={feePlan.isActive}
            onChange={(e: any) =>
              handleStatusToggle(feePlan.id, e.target.checked)
            }
          />
        );
      },
      isSortable: false,
    },
    {
      id: "actions",
      accessorFn: () => "",
      header: "Actions",
      cell: (info: any) => {
        const feePlan = info?.row?.original;
        return (
          <BoxLayout sx={{ display: "flex" }}>
            <IconButton onClick={() => handleView(feePlan)} size="small">
              <ViewTransparentIcon />
            </IconButton>
            <IconButton onClick={() => handleEdit(feePlan)} size="small">
              <EditTransparentIcon />
            </IconButton>
          </BoxLayout>
        );
      },
      isSortable: false,
    },
  ];
};
