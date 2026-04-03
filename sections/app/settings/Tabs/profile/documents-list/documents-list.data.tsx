import { IconButton, Box } from "@mui/material";
import { ChipStatus, EyeIcon, DeleteIcon } from "@root/components";

export const DOCUMENT_STATUS = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
} as const;

export type DocumentStatusType =
  (typeof DOCUMENT_STATUS)[keyof typeof DOCUMENT_STATUS];

export interface IDocument {
  id: string;
  documentName: string;
  documentType: string;
  status: DocumentStatusType;
  reason: string;
  docUrl?: string;
}

export const getDocumentsColumns = (
  onDelete: (id: string) => void,
  onView: (document: IDocument) => void
) => [
  {
    id: "documentName",
    accessorFn: (row: IDocument) => row.documentName,
    header: "Document Name",
    cell: (info: any) => info.getValue() as string,
    isSortable: false,
  },
  {
    id: "documentType",
    accessorFn: (row: IDocument) => row.documentType,
    header: "Document Type",
    cell: (info: any) => info.getValue() as string,
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: IDocument) => row.status,
    header: "Status",
    cell: (info: any) => {
      const status = info.getValue() as string;
      return (
        <ChipStatus
          label={status}
          type={getStatusChipType(status as any)}
          shape="rounded"
        />
      );
    },
    isSortable: false,
  },
  {
    id: "reason",
    accessorFn: (row: IDocument) => row.reason,
    header: "Reason",
    cell: (info: any) => info.getValue() as string,
    isSortable: false,
  },
  {
    id: "actions",
    accessorFn: (row: IDocument) => row,
    header: "Actions",
    cell: (info: any) => {
      const document = info.getValue() as IDocument;
      const showDelete = document.status === DOCUMENT_STATUS.PENDING;

      return (
        <Box display="flex" alignItems="center" gap={0.5}>
          <IconButton
            size="small"
            onClick={() => onView(document)}
            aria-label="View document"
          >
            <EyeIcon width="20px" height="20px" iconColor="grayscale.500" />
          </IconButton>
          {showDelete && (
            <IconButton
              size="small"
              onClick={() => onDelete(document.id)}
              aria-label="Delete document"
            >
              <DeleteIcon
                width="20px"
                height="20px"
                iconColor="grayscale.500"
              />
            </IconButton>
          )}
        </Box>
      );
    },
    isSortable: false,
  },
];

export const getStatusChipType = (status: DocumentStatusType) => {
  switch (status) {
    case DOCUMENT_STATUS.APPROVED:
      return "success";
    case DOCUMENT_STATUS.REJECTED:
      return "error";
    case DOCUMENT_STATUS.PENDING:
      return "warning";
    default:
      return "default";
  }
};
