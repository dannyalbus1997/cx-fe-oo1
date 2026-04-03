import {
  CustomTypography,
  IconButton,
  StackLayout,
  ViewActionIcon,
} from "@root/components";
import DeleteUploadIcon from "@root/components/icons/DeleteUploadIcon";
import dayjs from "dayjs";

export interface DocumentRow {
  id: string;
  uploadedAt: string;
  documentName: string;
  uploadedBy: string | { firstName?: string; lastName?: string };
  mimeType?: string;
}

export const DOCUMENTS_DATA: DocumentRow[] = [];

export function getDocumentsColumns(
  onDelete?: (row: DocumentRow) => void,
  isDeleting?: boolean,
  onView?: (row: DocumentRow) => void,
): any[] {
  return [
    {
      id: "uploadedAt",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Uploaded At
        </CustomTypography>
      ),
      accessorFn: (row: DocumentRow) => row.uploadedAt,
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
      id: "documentName",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Document Name
        </CustomTypography>
      ),
      accessorFn: (row: DocumentRow) => row.documentName,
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
      id: "uploadedBy",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Uploaded By
        </CustomTypography>
      ),
      accessorFn: (row: DocumentRow) => row.uploadedBy,
      cell: (info: any) => (
        <CustomTypography
          variant="textXs"
          customStyles={{ color: "grayscale.900" }}
        >
          {(() => {
            const value = info.getValue();
            if (typeof value === "string") return value;
            const first = value?.firstName ?? "";
            const last = value?.lastName ?? "";
            const fullName = `${first} ${last}`.trim();
            return fullName || "—";
          })()}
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
      accessorFn: (row: DocumentRow) => row.id,
      cell: (info: any) => {
        const row = info?.row?.original as DocumentRow;
        return (
          <StackLayout direction="row" alignItems="center">
            <IconButton
              icon={<ViewActionIcon width="20px" height="20px" />}
              onClick={() => onView?.(row)}
            />
            <IconButton
              icon={<DeleteUploadIcon width="20px" height="20px" />}
              disabled={isDeleting}
              onClick={() => onDelete?.(row)}
            />
          </StackLayout>
        );
      },
      isSortable: false,
    },
  ];
}

export const DOCUMENTS_COLUMNS = getDocumentsColumns();
