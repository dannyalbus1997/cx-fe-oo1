export const addDocumentModalStyles = {
    container: {
        p: 0.5,
    },
    attachmentLabel: {
        mb: 1.5,
        fontWeight: 600,
        color: "grayscale.800",
    },
    dropZone: (isDragging: boolean) => ({
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: `2px dashed`,
        borderColor: "grayscale.300",
        borderRadius: "8px",
        p: 4,
        cursor: "pointer",
        bgcolor: isDragging ? "primary.50" : "grayscale.50",
        transition: "all 0.3s",
        minHeight: "200px",
    }),
    dragText: {
        mt: 2,
        color: "grayscale.700",
        fontWeight: 500,
    },
    dragSubText: {
        mt: 1,
        color: "grayscale.500",
    },
    uploadedFileContainer: {
        mt: 2,
        p: 1,
        border: "1px solid",
        borderColor: "grayscale.200",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        gap: 2,
    },
    uploadedFileContent: {
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        flex: 1,
    },
    uploadedFileDetails: {
        flex: 1,
    },
    fileName: {
        fontWeight: 500,
        color: "grayscale.800",
    },
    fileFormat: {
        color: "grayscale.600",
        mt: 0.5,
    },
    fileSize: {
        color: "grayscale.600",
    },
    progressBar: {
        mt: 1,
        height: 6,
        borderRadius: 1,
    },
    deleteButton: {
        color: "error.main",
    },
};

