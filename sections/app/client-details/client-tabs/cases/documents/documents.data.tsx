import React from "react";
import { CustomTypography } from "@root/components";

export interface DocumentRow {
  id: string;
  uploadedAt: string;
  documentName: string;
  uploadedBy: string;
}

export const DOCUMENTS_DATA: DocumentRow[] = [];

export const DOCUMENTS_COLUMNS: any[] = [
  {
    id: "uploadedAt",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Uploaded At
      </CustomTypography>
    ),
    accessorFn: (row: DocumentRow) => row.uploadedAt,
    cell: (info: any) => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
        {info.getValue()}
      </CustomTypography>
    ),
    isSortable: false,
  },
  {
    id: "documentName",
    header: (
      <CustomTypography variant="textSm" customStyles={{ color: "grayscale.900", fontWeight: 600 }}>
        Document Name
      </CustomTypography>
    ),
    accessorFn: (row: DocumentRow) => row.documentName,
    cell: (info: any) => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
        {info.getValue()}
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
    accessorFn: (row: DocumentRow) => row.uploadedBy,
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
    accessorFn: (row: DocumentRow) => row.id,
    cell: () => (
      <CustomTypography variant="textXs" customStyles={{ color: "grayscale.600" }}>
        —
      </CustomTypography>
    ),
    isSortable: false,
  },
];
