export const accountManagerStyles = {
    dividerStyles: {
        mb: 1,
        borderWidth: "1px",
        borderColor: "primary.50",
    },

    tableWrapper: {
        overflowX: "auto",
        overflowY: "auto",
        maxHeight: "400px",
        "&::-webkit-scrollbar": {
            width: "6px",
            height: "6px",
        },
        "&::-webkit-scrollbar-thumb": {
            backgroundColor: "primary.main",
            borderRadius: "4px",
            "&:hover": {
                backgroundColor: "grayscale.500",
            },
        },
    },

    table: {
        borderCollapse: "separate",
        borderSpacing: 0,
    },

    tableRow: {
        "& td": {
            borderBottom: "none",
        },
    },

    nameCell: {
        p: 1.5,
        textAlign: "start",
        minWidth: "130px",
    },

    roleCell: {
        p: 1.5,
        minWidth: "175px",
    },

    emailCell: {
        p: 1.5,
    },

    statusCell: {
        p: 1.5,
        textAlign: "end",
    },

    nameContainer: {
        display: "flex",
        gap: 1,
        alignItems: "center",
    },

    statusContainer: {
        cursor: "pointer",
        display: "inline-block",
    },

    statusChip: {
        fontWeight: 600,
    },

    assignButtonContainer: {
        display: "flex",
        justifyContent: "flex-end",
        mt: 2,
    },

    assignButton: {
        borderRadius: "10px",
        textTransform: "none",
        px: 2,
        py: 1,
    },
};

