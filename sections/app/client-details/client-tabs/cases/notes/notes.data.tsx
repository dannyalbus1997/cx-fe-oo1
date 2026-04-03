import React from "react";
import { CustomTypography } from "@root/components";

export interface NoteRow {
  id: string;
  uploadedAt: string;
  note: string;
  uploadedBy: string;
}

export const NOTES_DATA: NoteRow[] = [];

export const NOTES_COLUMNS: any[] = [
  {
    id: "uploadedAt",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Uploaded At
      </CustomTypography>
    ),
    accessorFn: (row: NoteRow) => row.uploadedAt,
    cell: (info: any) => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "note",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Note
      </CustomTypography>
    ),
    accessorFn: (row: NoteRow) => row.note,
    cell: (info: any) => (
      <CustomTypography
        variant="textXs"
        customStyles={{
          color: "grayscale.900",
          maxWidth: 200,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {info.getValue()?.replace(/<[^>]*>/g, "") || "—"}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "uploadedBy",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Uploaded By
      </CustomTypography>
    ),
    accessorFn: (row: NoteRow) => row.uploadedBy,
    cell: (info: any) => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "actions",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Actions
      </CustomTypography>
    ),
    accessorFn: (row: NoteRow) => row.id,
    cell: () => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.600" }}>
        —
      </CustomTypography>
    ),
    isSortable: false,
  },
];
