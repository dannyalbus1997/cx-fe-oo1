import MarkChatUnreadOutlinedIcon from "@mui/icons-material/MarkChatUnreadOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import FeedbackOutlinedIcon from "@mui/icons-material/FeedbackOutlined";
import { ChipStatus } from "@root/components";
import dayjs from "dayjs";

export const casesData = [
  { id: 1, title: "New Cases", count: 1, icon: <MarkChatUnreadOutlinedIcon />, color: "warning.500", backgroundColor: "warning.100" },
  { id: 2, title: "Closed Cases", count: 2, icon: null, backgroundColor: "error.100", color: "error.500" },
  { id: 3, title: "Open Cases", count: 3, icon: <ChatOutlinedIcon />, color: "success.500", backgroundColor: "success.100" },
  { id: 4, title: "In Progress Cases", count: 4, icon: <FeedbackOutlinedIcon />, color: "secondary.500", backgroundColor: "secondary.100" },
];
export const STATUS_OPTIONS = [
    { _id: "Open", label: "Open" },
    { _id: "In Progress", label: "In Progress" },
    { _id: "Blocked", label: "Blocked" },
    { _id: "Closed", label: "Closed" },
];

export const TYPE_OPTIONS = [
    { _id: "Profile", label: "Profile" },
    { _id: "Transaction", label: "Transaction" },
];

export const ASSIGNEE_OPTIONS = [
    { _id: "unassigned", label: "Unassigned" },
    { _id: "fariha", label: "Farihka Almas (Compliance)", email: "farihka.almas@consultancyoutfit.co.uk" },
    { _id: "user1", label: "John Doe" },
    { _id: "user2", label: "Jane Smith" },
    { _id: "user3", label: "Support Team" },
] as { _id: string; label: string; email?: string }[];

export interface AddCaseForm {
    title: string;
    caseType: { _id: string; label: string } | null;
    description: string;
    assignee: { _id: string; label: string } | null;
}

export interface CaseRow {
    createdAt: string;
    status: "Open" | "In Progress" | "Blocked" | "Closed";
    caseId: string;
    title?: string;
    caseType: string;
    description: string;
    relatesTo: string;
    assignedTo: string;
    assignedToEmail?: string;
    assignedToRole?: string;
    followup: string;
    updatedAt: string;
}

export const CASES_TABLE_COLUMNS = [
    {
        id: "createdAt",
        header: "Creation Date",
        accessorFn: (row: CaseRow) => row.createdAt,
        cell: (info: any) => dayjs(info.getValue()).format("DD-MM-YYYY HH:mm A"),
        isSortable: false,
    },
    {
        id: "status",
        header: "Status",
        accessorFn: (row: CaseRow) => row.status,
        cell: (info: any) => {
            const value = info.getValue() as CaseRow["status"];

            const config: { type: "success" | "warning" | "error" | "info"; label: string } =
                value === "Open"
                    ? { type: "warning", label: "Open" }
                    : value === "In Progress"
                        ? { type: "info", label: "In Progress" }
                        : value === "Blocked"
                            ? { type: "error", label: "Blocked" }
                            : { type: "success", label: "Closed" };

            // Make warning chip background more visible (stronger yellow)
            const isWarning = config.type === "warning";

            return (
                <ChipStatus
                    label={config.label}
                    type={config.type}
                    size="small"
                    shape="fullRounded"
                    backgroundColor={isWarning ? "warning.100" : undefined}
                    textColor={isWarning ? "warning.700" : undefined}
                />
            );
        },
        isSortable: false,
    },
    {
        id: "id",
        header: "ID",
        accessorFn: (row: CaseRow) => row.caseId,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "type",
        header: "Type",
        accessorFn: (row: CaseRow) => row.caseType,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "description",
        header: "Description",
        accessorFn: (row: CaseRow) => row.description,
        cell: (info: any) => info.getValue(),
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
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "lastUpdate",
        header: "Last Update",
        accessorFn: (row: CaseRow) => row.updatedAt,
        cell: (info: any) => dayjs(info.getValue()).format("DD-MM-YYYY HH:mm A"),
        isSortable: false,
    },
];

export const CASES_TABLE_DATA: CaseRow[] = [
    {
        createdAt: "22-Dec-2025 4:38 PM",
        status: "Open",
        caseId: "CT2212-492972",
        title: "Testing",
        caseType: "Transaction",
        description: "need to verify the transaction",
        relatesTo: "ABC Corporations Ltd",
        assignedTo: "Fariha",
        assignedToEmail: "farihka.almas@consultancyoutfit.co.uk",
        assignedToRole: "Compliance",
        followup: "02-Feb-2026 10:33 AM",
        updatedAt: "02-Feb-2026 10:33 AM",
    },
    {
        createdAt: "22-Dec-2025 4:38 PM",
        status: "In Progress",
        caseId: "CT2212-492972",
        caseType: "Transaction",
        description: "Testing - Need to verify the transaction",
        relatesTo: "ABC Corporations Ltd",
        assignedTo: "Unassigned",
        followup: "02-Feb-2026 10:33 AM",
        updatedAt: "02-Feb-2026 10:33 AM",
    },
    {
        createdAt: "22-Dec-2025 4:38 PM",
        status: "Blocked",
        caseId: "CT2212-492972",
        caseType: "Transaction",
        description: "Testing - Need to verify the transaction",
        relatesTo: "ABC Corporations Ltd",
        assignedTo: "Unassigned",
        followup: "02-Feb-2026 10:33 AM",
        updatedAt: "02-Feb-2026 10:33 AM",
    },
    {
        createdAt: "22-Dec-2025 4:38 PM",
        status: "Closed",
        caseId: "CT2212-492972",
        caseType: "Transaction",
        description: "Testing - Need to verify the transaction",
        relatesTo: "ABC Corporations Ltd",
        assignedTo: "Unassigned",
        followup: "02-Feb-2026 10:33 AM",
        updatedAt: "02-Feb-2026 10:33 AM",
    },
    {
        createdAt: "15-Jan-2026 10:00 AM",
        status: "Open",
        caseId: "CT2212-492973",
        caseType: "Profile",
        description: "Profile verification case",
        relatesTo: "XYZ Ltd",
        assignedTo: "Unassigned",
        followup: "",
        updatedAt: "15-Jan-2026 10:00 AM",
    },
];
export interface CasesFilterForm {
    status: { _id: string; label: string } | null;
    type: { _id: string; label: string } | null;
    dateFrom: Date | null;
    dateTo: Date | null;
}