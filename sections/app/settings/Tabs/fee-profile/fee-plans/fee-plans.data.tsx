import { IconButton } from "@mui/material";
import EditTransparentIcon from "@root/assets/common/edit-transparent-icon";
import ViewTransparentIcon from "@root/assets/common/view-transparent-icon";
import { BoxLayout, CustomTypography } from "@root/components";
import dayjs from "dayjs";
import type { FeePlanData, FeePlansColumnsProps } from "../fee-profile.interface";

export const FeePlansColumns = ({
  handleView,
  handleEdit,
}: FeePlansColumnsProps) => {
  return [
    {
      id: "srNo",
      accessorFn: () => "",
      header: "Sr.No",
      cell: (info: any) => {
        const index = info.row.index;
        return (
          <CustomTypography variant="textMd">{index + 1}</CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "feeProfileName",
      accessorFn: (row: FeePlanData) => row?.feeProfileName,
      header: "Profile Name",
      cell: (info: any) => {
        return <CustomTypography>{info?.getValue()}</CustomTypography>;
      },
      isSortable: false,
    },
    {
      id: "createdAt",
      accessorFn: (row: FeePlanData) => row?.createdAt,
      header: "Date Created",
      cell: (info: any) => (
        <CustomTypography variant="textMd">{dayjs(info?.getValue()).format("DD MMM-YYYY, HH:mm")}</CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "actions",
      accessorFn: () => "",
      header: "Actions",
      cell: (info: any) => {
        const role = info?.row?.original;
        return (
          <BoxLayout sx={{ display: "flex" }}>
            <IconButton onClick={() => handleView(role)} size="small">
              <ViewTransparentIcon />
            </IconButton>
            <IconButton onClick={() => handleEdit(role)} size="small">
              <EditTransparentIcon />
            </IconButton>
          </BoxLayout>
        );
      },
      isSortable: false,
    },
  ];
};
