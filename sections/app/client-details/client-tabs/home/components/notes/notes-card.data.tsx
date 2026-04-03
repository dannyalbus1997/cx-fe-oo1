
import dayjs from "dayjs";
import { IconButton } from "@mui/material";
import { ViewActionIcon } from "@root/components";
import type { Note } from "./notes-card.interface";

export const getNotesTableColumns = (onViewNoteClick?: (note: Note) => void): any[] => [
  {
    id: "updateAt",
    accessorFn: (row: Note) => row.updatedAt,
    header: "Update At",
    cell: (info: any) => {
      const date = info.getValue();
      return date ? dayjs(date).format("MM/DD/YYYY") : "-";
    },
    isSortable: false,
  },
  {
    id: "note",
    accessorFn: (row: Note) => row.note,
    header: "Note",
    cell: (info: any) => info.getValue(),
    isSortable: false,
  },
  {
    id: "uploadedBy",
    accessorFn: (row: Note) => row.creator,
    header: "Uploaded By",
    cell: (info: any) => {
      const user = info.getValue();
      return user ? `${user.firstName} ${user.middleName ? `${user.middleName} ` : ""}${user.lastName}` : "-";
    },
    isSortable: false,
  },
  {
    id: "action",
    accessorFn: (row: Note) => row,
    header: "Action",
    cell: (info: any) => (
      <IconButton
        size="small"
        onClick={(e) => {
          e.stopPropagation();
          onViewNoteClick?.(info.getValue());
        }}
        sx={{ color: "primary.main" }}
      >
        <ViewActionIcon />
      </IconButton>
    ),
    isSortable: false,
  },
];

