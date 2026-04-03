import { Box, Typography, IconButton } from "@mui/material";
import {
  ChipStatus,
  ViewActionIcon,
} from "@root/components";
import type { DocumentData } from "../../verification.interface";
import { SumsubWebHookResponseResult } from "@root/enums/setting-tab.enums";



// Table columns for Identity Documents
export const getIdentityDocumentColumns = (
  handleViewDocument?: (document: DocumentData) => void,
) => [
  {
    id: "documentType",
    accessorFn: (row: any) => row.fileMetadata?.fileType,
    header: "Document Type",
    cell: (info: any) => (
      <Typography variant="body2" color="grayscale.800">
        {info.getValue() as string}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "documentName",
    accessorFn: (row: any) => row.fileMetadata?.fileName,
    header: "Document Name",
    cell: (info: any) => (
      <Typography variant="body2" color="grayscale.800">
        {info.getValue() as string}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "documentNumber",
    accessorFn: (row: DocumentData) => row.documentNumber,
    header: "Document Number",
    cell: (info: any) => (
      <Typography variant="body2" color="grayscale.800">
        {info.getValue() as string}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "Date",
    accessorFn: (row: any) => row.addedDate,
    header: "Date",
    cell: (info: any) => (
      <Typography variant="body2" color="grayscale.800">
        {info.getValue() as string}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: any) => row.reviewResult?.reviewAnswer,
    header: "Status",
    cell: (info: any) => {
      const status = info.getValue() as string;
      return (
        <ChipStatus
          label={status === SumsubWebHookResponseResult.GREEN ? "Approved" : status === SumsubWebHookResponseResult.RED ? "Rejected" : "Pending"}
          type={status === SumsubWebHookResponseResult.GREEN ? "success" : status === SumsubWebHookResponseResult.RED ? "error" : "warning"}
          shape="rounded"
          size="small"
        />
      );
    },
    isSortable: false,
  },
  {
    id: "actions",
    accessorFn: (row: DocumentData) => row,
    header: "Actions",
    cell: (info: any) => (
      <Box display="flex" alignItems="center" gap={1}>
        {handleViewDocument && (
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleViewDocument(info.getValue() as DocumentData);
            }}
            aria-label="View document"
          >
            <ViewActionIcon />
          </IconButton>
        )}
      </Box>
    ),
    isSortable: false,
  },
];

