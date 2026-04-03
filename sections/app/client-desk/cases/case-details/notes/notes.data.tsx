import React from "react";
import { CustomTypography, IconButton, ViewActionIcon } from "@root/components";
import dayjs from "dayjs";

export interface NoteRow {
  id: string;
  uploadedAt: string;
  note: string;
  uploadedBy: string;
}

export const NOTES_DATA: NoteRow[] = [];

export function getNotesColumns(onView?: (row: NoteRow) => void): any[] {
  return [
    {
      id: "createdAt",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Created
        </CustomTypography>
      ),
      accessorFn: (row: NoteRow) => row.uploadedAt,
      cell: (info: any) => (
        <CustomTypography fontWeight={600} variant="body2">
          {dayjs(info.getValue()).format("MM-DD-YYYY")}
          <CustomTypography component="p" variant="caption">
            {dayjs(info.getValue()).format("h:mm A")}
          </CustomTypography>
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "note",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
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
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Uploaded By
        </CustomTypography>
      ),
      accessorFn: (row: NoteRow) => row.uploadedBy,
      cell: (info: any) => (
        <CustomTypography
          variant="textXs"
          customStyles={{ color: "grayscale.900" }}
        >
          {info.getValue()}
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "actions",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Actions
        </CustomTypography>
      ),
      accessorFn: (row: NoteRow) => row.id,
      cell: (info: any) => {
        const row = info?.row?.original as NoteRow;
        return (
          <IconButton
            icon={<ViewActionIcon width="20px" height="20px" />}
            onClick={() => onView?.(row)}
          />
        );
      },
      isSortable: false,
    },
  ];
}

/** Columns with no view handler (for backwards compatibility) */
export const NOTES_COLUMNS = getNotesColumns();
