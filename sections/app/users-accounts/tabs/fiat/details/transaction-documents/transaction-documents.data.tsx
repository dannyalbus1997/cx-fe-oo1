"use client";
import { BoxLayout, IconButton, DeleteIcon, EyeIcon } from "@root/components";
import { DATE_TIME_FORMATS, otherDateFormat } from "@root/utils";


export const TRANSACTION_DOCUMENTS_COLUMNS: any = (onDelete: (id: string) => void) => [
    {
        id: "uploadedAt",
        accessorFn: (row: any) => row?.updatedAt,
        header: "Uploaded At",
        cell: (info: any) => {
            const value = info?.getValue?.();
            if (!value) return "N/A";
            try {
                const formatted = otherDateFormat(value, DATE_TIME_FORMATS?.DD_MM_YYYY_FORWARD_SLASH);
                if (!formatted || formatted === "Invalid Date" || formatted === "NaN" || formatted.trim() === "") {
                    return "N/A";
                }
                return formatted;
            } catch {
                return "N/A";
            }
        },
        isSortable: true,
    },
    {
        id: "documentName",
        accessorFn: (row: any) => row?.originalName,
        header: "Document Name",
        cell: (info: any) => info?.getValue() as string ?? "N/A",
        isSortable: true,
    },
    {
        id: "uploadedBy",
        accessorFn: (row: any) => row?.uploadedBy,
        header: "Uploaded By",
        cell: (info: any) => info?.getValue() as string ?? "N/A",
        isSortable: true,
    },
    {
        id: "action",
        accessorFn: (row: any) => row,
        header: "Actions",
        cell: (info: any) => {
            const document = info.getValue() as any;
            return (
                <BoxLayout>
                    <IconButton
                        icon={<EyeIcon width="20px" height="20px" iconColor="grayscale.500" />}
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    />
                    <IconButton
                        icon={<DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />}
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (document?.id) {
                                onDelete(document.id);
                            }
                        }}
                        aria-label="Delete document"
                    />
                </BoxLayout>
            );
        },
        isSortable: true,
    },
];