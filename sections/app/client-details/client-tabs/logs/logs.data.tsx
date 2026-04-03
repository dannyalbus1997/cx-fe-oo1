import dayjs from "dayjs";
import { COUNTRIES } from "constants/countries";

export const COUNTRY_OPTIONS = COUNTRIES.map((country) => ({
    _id: country.name,
    label: country.name,
}));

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
    activityType: string;
    actionName: string;
    ipAddress: string;
    performedByCountry: string;
    performedByName: string;
}

export const CASES_TABLE_COLUMNS = [
    {
        id: "creationDate",
        header: "Creation Date",
        accessorFn: (row: CaseRow) => row.createdAt,
        cell: (info: any) => dayjs(info.getValue()).format("DD-MM-YYYY HH:mm A"),
        isSortable: false,
    },
    {
        id: "logName",
        header: "Log Name",
        accessorFn: (row: CaseRow) => row.activityType,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "activity",
        header: "Activity",
        accessorFn: (row: CaseRow) => row.actionName,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "ipAddress",
        header: "IP Address",
        accessorFn: (row: CaseRow) => row.ipAddress,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "ipCountry",
        header: "IP Country",
        accessorFn: (row: CaseRow) => row.performedByCountry,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
    {
        id: "user",
        header: "User",
        accessorFn: (row: CaseRow) => row.performedByName,
        cell: (info: any) => info.getValue(),
        isSortable: false,
    },
];

export interface CasesFilterForm {
    country: { _id: string; label: string } | null;
    from: Date | null;
    to: Date | null;
}