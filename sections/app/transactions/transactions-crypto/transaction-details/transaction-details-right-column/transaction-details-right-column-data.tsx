"use client";

import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { ChipStatus } from "@root/components";
import { EyeIcon, DeleteIcon } from "@root/components/icons";
import { otherDateFormat, DATE_TIME_FORMATS } from "@root/utils";

// Right column static data

export const SUMSUB_ID = "69327e6272f0b75af87a25e8";

export const TRANSACTION_MONITORING = {
  reviewStatus: "Pending",
  reviewAnswer: "-",
  score: "0",
} as const;

export const DOCUMENTS_TABLE_HEADERS = [
  "Uploaded At",
  "Document Name",
  "Uploaded By",
  "Action",
] as const;

export const DOCUMENTS_TABLE_ROWS = [
  {
    uploadedAt: "30/11/2025",
    documentName: "Supporting Document",
    uploadedBy: "User Active",
  },
] as const;

export const NOTES_TABLE_HEADERS = [
  "Created",
  "Note",
  "Uploaded By",
  "Action",
] as const;

export const NOTES_TABLE_ROWS = [
  {
    created: "30/11/2025",
    note: "User status updated",
    uploadedBy: "Rainer Yaeger",
  },
] as const;

// Table column definitions for CustomTable

export const TRANSACTION_MONITORING_COLUMNS = [
  {
    id: "reviewStatus",
    accessorFn: (row: typeof TRANSACTION_MONITORING) => row?.reviewStatus,
    header: "Review Status",
    cell: (info: any) => (
      <ChipStatus label={info.getValue()} type={info.getValue() === "completed" ? "success" : "warning"} size="small" />
    ),
    isSortable: false,
  },
  {
    id: "reviewAnswer",
    accessorFn: (row: typeof TRANSACTION_MONITORING) => row?.reviewAnswer,
    header: "Review Answer",
    cell: (info: any) => (
      <Typography variant="textMd" color="grayscale.600">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "score",
    accessorFn: (row: typeof TRANSACTION_MONITORING) => row?.score,
    header: "Score",
    cell: (info: any) => (
      <Typography variant="textMdMedium" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
];

export const DOCUMENTS_TABLE_COLUMNS = [
  {
    id: "updatedAt",
    accessorFn: (row: { updatedAt: string }) => row?.updatedAt,
    header: "Uploaded At",
    cell: (info: any) => {
      const value = info.getValue();
      const formatted = value
        ? otherDateFormat(value, DATE_TIME_FORMATS.DD_MMM_YYYY_KEBAB_12H_TIME) ?? "-"
        : "-";
      return (
        <Typography variant="textMd" color="grayscale.800">
          {formatted}
        </Typography>
      );
    },
    isSortable: false,
  },
  {
    id: "originalName",
    accessorFn: (row: { originalName: string }) => row?.originalName,
    header: "Document Name",
    cell: (info: any) => (
      <Typography variant="textMd" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "updatedByName",
    accessorFn: (row: { updatedByName: string }) => row?.updatedByName,
    header: "Uploaded By",
    cell: (info: any) => (
      <Typography variant="textMd" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "action",
    accessorFn: (row: object) => row,
    header: "Action",
    cell: () => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <IconButton
          size="small"
          aria-label="View document"
          sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
        >
          <EyeIcon width="20px" height="20px" iconColor="grayscale.500" />
        </IconButton>
        <IconButton
          size="small"
          aria-label="Delete document"
          sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
        >
          <DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />
        </IconButton>
      </Box>
    ),
    isSortable: false,
  },
];

/** Documents table columns with view and delete callbacks for use in transaction details. */
export function getDocumentsTableColumns(
  onViewDocument: (documentId: string) => void,
  onDeleteDocument: (documentId: string) => void
) {
  return DOCUMENTS_TABLE_COLUMNS.map((col) =>
    col.id === "action"
      ? {
          ...col,
          cell: (info: any) => {
            const row = info.row.original as { id?: string };
            return (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <IconButton
                  size="small"
                  aria-label="View document"
                  onClick={() => row?.id && onViewDocument(row.id)}
                  sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
                >
                  <EyeIcon width="20px" height="20px" iconColor="grayscale.500" />
                </IconButton>
                <IconButton
                  size="small"
                  aria-label="Delete document"
                  onClick={() => row?.id && onDeleteDocument(row.id)}
                  sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
                >
                  <DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />
                </IconButton>
              </Box>
            );
          },
        }
      : col
  );
}

export const NOTES_TABLE_COLUMNS = [
  {
    id: "createdAt",
    accessorFn: (row: { createdAt: string }) => row?.createdAt,
    header: "Created",
    cell: (info: any) => {
      const value = info.getValue();
      const formatted = value
        ? otherDateFormat(value, DATE_TIME_FORMATS.DD_MMM_YYYY_KEBAB_12H_TIME) ?? "-"
        : "-";
      return (
        <Typography variant="textMd" color="grayscale.800">
          {formatted}
        </Typography>
      );
    },
    isSortable: false,
  },
  {
    id: "note",
    accessorFn: (row: { note: string }) => row?.note,
    header: "Note",
    cell: (info: any) => (
      <Typography variant="textMd" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "uploadedBy",
    accessorFn: (row: { uploadedBy: string }) => row?.uploadedBy,
    header: "Uploaded By",
    cell: (info: any) => (
      <Typography variant="textMd" color="grayscale.800">
        {info.getValue()}
      </Typography>
    ),
    isSortable: false,
  },
  {
    id: "action",
    accessorFn: (row: object) => row,
    header: "Action",
    cell: () => (
      <IconButton
        size="small"
        aria-label="View note"
        sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
      >
        <EyeIcon width="20px" height="20px" iconColor="grayscale.500" />
      </IconButton>
    ),
    isSortable: false,
  },
];

/** Notes table columns with view note callback. */
export function getNotesTableColumns(onViewNote: (noteText: string) => void) {
  return NOTES_TABLE_COLUMNS.map((col) =>
    col.id === "action"
      ? {
          ...col,
          cell: (info: any) => {
            const row = info.row.original as { note?: string };
            return (
              <IconButton
                size="small"
                aria-label="View note"
                onClick={() => row?.note != null && onViewNote(row.note)}
                sx={{ "&:hover": { backgroundColor: "grayscale.50" } }}
              >
                <EyeIcon width="20px" height="20px" iconColor="grayscale.500" />
              </IconButton>
            );
          },
        }
      : col
  );
}
