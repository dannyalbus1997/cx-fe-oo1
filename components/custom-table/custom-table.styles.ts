import { styled } from "@mui/material/styles";
import type { Theme } from "@mui/material";
import { TableCell, TableRow, tableCellClasses } from "@mui/material";

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: `${theme.palette.grayscale[100]} !important`,
    height: 44,
    color: theme.palette.grayscale[800],
    textAlign: "left",
    fontWeight: 600,
    fontSize: "14px",
    
    textTransform: "capitalize",
    whiteSpace: "nowrap",
    zIndex: 1,
    padding: "0px 15px",
    borderBottom: "none",
    borderRadius: "4px",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 16,
    fontWeight: 400,
    textAlign: "left",
    color: theme.palette.grayscale[600],
    
    whiteSpace: "pre-wrap",
    padding: "10px 15px",
    borderBottom: "none",
  },
}));

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  background: theme.palette.background.paper,
  borderRadius: "4px",

  "&:last-of-type td, &:last-of-type th": {
    borderBottom: "none",
  },

  "&:first-of-type th": {
    background: theme.palette.background.default,
    border: "none",
    borderRadius: 0,
  },

  "&:first-of-type": {
    background: theme.palette.background.paper,
  },
}));

export const styles = {
  tableContainer: (tableContainerSX: any, theme: any) => ({
    "&::-webkit-scrollbar": {
      width: 10,
      height: 6,
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: theme.palette.primary.main,
      borderRadius: 2,
    },
    mt: theme.palette.mode === "dark" ? 0.5 : 0,
    ...tableContainerSX,
  }),
  cell: {
    display: "flex",
    justifyContent: "flex-start",
  },

  currentPageBox: {
    display: "flex",
    my: "15px",
    px: "25px",
    alignItems: "center",
  },

  currentPage: (theme: any) => ({
    color: theme.palette.grey[600],
    fontSize: "12px",
    
  }),
  error: (theme: Theme) => ({
    background: theme.palette.background.paper,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }),

  pagination: (theme: any) => ({
    ".Mui-selected": {
      backgroundColor: `${theme.palette.primary.main} !important`,
      color: theme.palette.common.white,
    },
  }),
};
