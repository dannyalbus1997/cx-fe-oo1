import { ChipStatus, CustomTypography, IconButton } from "@root/components";
import ClosedCasesIcon from "@root/components/icons/ClosedCasesIcon";
import InProgressCasesIcon from "@root/components/icons/InprogessCasesIcon";
import NewCasesIcon from "@root/components/icons/NewCasesIcon";
import OpenCasesIcon from "@root/components/icons/OpenCasesIcon";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import { useRouter } from "next/navigation";
import { paths } from "@root/path";
import type { CaseStatusCounts } from "@root/services/app/cases-api/cases-api";
import dayjs from "dayjs";
import { UserRoles } from "@root/enums/user-roles.enum";

const CASES_CARD_CONFIG = [
  {
    id: "Open",
    title: "Open Cases",
    icon: <ClosedCasesIcon />,
    backgroundColor: "error.100" as const,
  },
  {
    id: "In Progress",
    title: "In Progress Cases",
    icon: <OpenCasesIcon />,
    backgroundColor: "success.100" as const,
  },
  {
    id: "Blocked",
    title: "Blocked Cases",
    icon: <NewCasesIcon />,
    backgroundColor: "tertiary.100" as const,
  },
  {
    id: "Closed",
    title: "Closed Cases",
    icon: <InProgressCasesIcon />,
    backgroundColor: "warning.100" as const,
  },
] as const;

export function getCasesCardConfig(statusCounts: CaseStatusCounts | undefined) {
  if (!statusCounts) {
    return CASES_CARD_CONFIG.map((c) => ({ ...c, count: 0 }));
  }
  return CASES_CARD_CONFIG.map((config) => ({
    ...config,
    count: statusCounts[config.id as keyof CaseStatusCounts] ?? 0,
  }));
}

export const casesData = getCasesCardConfig(undefined);
export const STATUS_OPTIONS = [
  { _id: "Open", label: "Open" },
  { _id: "In Progress", label: "In Progress" },
  { _id: "Blocked", label: "Blocked" },
  { _id: "Closed", label: "Closed" },
];

export const TYPE_OPTIONS = [
  { _id: "Transaction", label: "Transaction" },
  { _id: "Account", label: "Account" },
];

export const ASSIGNEE_OPTIONS = [
  { _id: "unassigned", label: "Unassigned" },
  {
    _id: "fariha",
    label: "Farihka Almas (Compliance)",
    email: "farihka.almas@consultancyoutfit.co.uk",
  },
  { _id: "user1", label: "John Doe" },
  { _id: "user2", label: "Jane Smith" },
  { _id: "user3", label: "Support Team" },
] as { _id: string; label: string; email?: string }[];

export interface AddCaseForm {
  client: { id: string; label: string } | null;
  caseType: { _id: string; label: string } | null;
  title: string;
  description: string;
  attachment: string;
  assignee: { id: string; label: string } | null;
  isShared: boolean;
}

export interface CaseRow {
  creationDate: string;
  status: "Open" | "In Progress" | "Blocked" | "Closed";
  id: string;
  caseId?: string;
  title?: string;
  type: string;
  description: string;
  relatesTo: string;
  assignedTo: string;
  assignedToEmail?: string;
  assignedToRole?: string;
  followup: string;
  lastUpdate: string;
  updatedAt: string;
}

export function CasesTableColumns({
  userRole,
  onViewCase,
}: {
  userRole: string;
  onViewCase?: (row: CaseRow) => void;
}) {
  const router = useRouter();
  return [
    {
      id: "creationDate",
      header: "Creation Date",
      accessorFn: (row: CaseRow) => (
        <CustomTypography fontWeight={600} variant="body1">
          {row.creationDate}
          <CustomTypography component="p" variant="caption">
            4:30 PM
          </CustomTypography>
        </CustomTypography>
      ),
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "status",
      header: "Status",
      accessorFn: (row: CaseRow) => row.status,
      cell: (info: any) => {
        const value = info.getValue() as CaseRow["status"];

        const config: {
          type: "success" | "warning" | "error" | "info";
          label: string;
        } =
          value === "Open"
            ? { type: "info", label: "Open" }
            : value === "In Progress"
              ? { type: "warning", label: "In Progress" }
              : value === "Blocked"
                ? { type: "error", label: "Blocked" }
                : { type: "success", label: "Closed" };

        const isWarning = config.type === "warning";

        return (
          <ChipStatus
            label={config.label}
            type={config.type}
            size="medium"
            shape="fullRounded"
            backgroundColor={isWarning ? "warning.100" : undefined}
            textColor={isWarning ? "warning.700" : undefined}
            sx={{ width: "10rem" }}
          />
        );
      },
      isSortable: false,
    },
    {
      id: "id",
      header: "ID",
      accessorFn: (row: CaseRow) => row.caseId ?? row.id,
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "type",
      header: "Type",
      accessorFn: (row: CaseRow) => row.type,
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "description",
      header: "Description",
      accessorFn: (row: CaseRow) => row.description,
      cell: (info: any) => (
        <CustomTypography
          customStyles={{
            color: "grayscale.900",
            maxWidth: 200,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {info.getValue() || "—"}
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "relatesTo",
      header: "Relates To",
      accessorFn: (row: CaseRow) => row.relatesTo,
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "assignedTo",
      header: "Assigned To",
      accessorFn: (row: CaseRow) => row.assignedTo,
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
    {
      id: "followup",
      header: "Followup",
      accessorFn: (row: CaseRow) => row.followup,
      cell: (info: any) => (
        <CustomTypography fontWeight={600} variant="body1">
          {info.getValue() || "—"}
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "updatedAt",
      header: "Last Update",
      accessorFn: (row: CaseRow) => row.updatedAt,
      cell: (info: any) => (
        <CustomTypography fontWeight={600} variant="body1">
          {dayjs(info.getValue()).format("MM-DD-YYYY")}
          <CustomTypography component="p" variant="caption">
            {dayjs(info.getValue()).format("h:mm A")}
          </CustomTypography>
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "action",
      header: "Action",
      accessorFn: (row: CaseRow) => (
        <IconButton
          icon={<RemoveRedEyeOutlinedIcon sx={{ color: "grayscale.500" }} />}
          onClick={() => {
            if (userRole !== UserRoles.SUPER_ADMIN && onViewCase) {
              onViewCase(row);
            } else {
              router.push(paths.clientDesk.caseDetails(row?.id));
            }
          }}
        />
      ),
      cell: (info: any) => info.getValue(),
      isSortable: false,
    },
  ];
}

export interface CasesFilterForm {
  status: { _id: string; label: string } | null;
  type: { _id: string; label: string } | null;
  dateFrom: Date | null;
  dateTo: Date | null;
  dateCreated?: Date | null;
  followUp?: Date | null;
  lastUpdate?: Date | null;
  assignedTo?: { _id: string; label: string } | null;
  relatedTo?: { _id: string; label: string } | null;
}
export const DOWNLOAD_OPTIONS: any[] = [
  {
    id: "excel",
    title: "Download Excel",
  },
  {
    id: "pdf",
    title: "Download PDF",
  },
];
