import { Box, Typography, IconButton } from "@mui/material";
import {
  ChipStatus,
  ViewActionIcon,
  EditActionIcon,
} from "@root/components";
import type { CosmonyXDocumentData } from "../verification.interface";

// Table columns for CosmonyX Documents
export const getCosmonyxDocumentColumns = (
  handleViewDocument: (document: CosmonyXDocumentData) => void,
  handleEditDocument: (document: CosmonyXDocumentData) => void,
) => [
  {
    id: "documentType",
    accessorFn: (row: CosmonyXDocumentData) => row.documentType,
    header: "Document Type",
    cell: (info: any) => {
      return (
        <Typography variant="body2" color="grayscale.800">
          {info.getValue() as string}
        </Typography>
      );
    },
    isSortable: false,
  },
  {
    id: "documentName",
    accessorFn: (row: CosmonyXDocumentData) => row.originalName,
    header: "Document Name",
    cell: (info: any) => (
      <Typography variant="body2" color="grayscale.800">
        {info.getValue() as string}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "status",
    accessorFn: (row: CosmonyXDocumentData) => row.status,
    header: "Status",
    cell: (info: any) => {
      const status = info.getValue() as string;
      return (
        <ChipStatus
          label={status}
          type={
            status === "approved"
              ? "success"
              : status === "pending"
              ? "warning"
              : "error"
          }
          shape="rounded"
          size="small"
        />
      );
    },
    isSortable: false,
  },
  {
    id: "actions",
    accessorFn: (row: CosmonyXDocumentData) => row,
    header: "Actions",
    cell: (info: any) => {
      const document = info.getValue() as CosmonyXDocumentData;
      return (
        <Box display="flex" alignItems="center" gap={1}>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleViewDocument(document);
            }}
            aria-label="View document"
          >
            <ViewActionIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleEditDocument(document);
            }}
            aria-label="Edit document"
          >
            <EditActionIcon />
          </IconButton>
        </Box>
      );
    },
    isSortable: false,
  },
];

