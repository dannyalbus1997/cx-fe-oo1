"use client";

import React from "react";
import { Box, CircularProgress, Grid2, Skeleton, Typography } from "@mui/material";
import { CommonCard, Button, CustomTable } from "@root/components";
import ShieldIcon from "@mui/icons-material/Shield";
import {
  TRANSACTION_MONITORING_COLUMNS,
  getDocumentsTableColumns,
  getNotesTableColumns,
} from "./transaction-details-right-column-data";
import TransactionDetailsRightColumnModals from "./transaction-details-right-column-modals";
import { useTransactionDetailsRightColumn } from "./use-transaction-details-right-column";
import { DATE_TIME_FORMATS, otherDateFormat } from "@root/utils";

interface TransactionDetailsRightColumnProps {
  transactionId?: string;
}

const TransactionDetailsRightColumn: React.FC<
  TransactionDetailsRightColumnProps
> = ({ transactionId }) => {
  const {
    isUploadDocumentOpen,
    setIsUploadDocumentOpen,
    isAddNoteOpen,
    setIsAddNoteOpen,
    noteDescription,
    setNoteDescription,
    handleAddNoteSubmit,
    isAddingNote,
    handleOpenAddNote,
    handleViewNote,
    handleCloseNoteModal,
    viewNoteContent,
    uploadDocumentMethods,
    handleUploadDocumentSubmit,
    documentsTableData,
    isDocumentsLoading,
    isDocumentsError,
    isDocumentsFetching,
    isDocumentsSuccess,
    isViewDocumentOpen,
    viewDocumentUrl,
    isViewDocumentLoading,
    handleViewDocument,
    closeViewDocumentModal,
    handleDeleteDocument,
    isDeleteDocumentModalOpen,
    closeDeleteDocumentModal,
    handleConfirmDeleteDocument,
    isDeletingDocument,
    notesTableData,
    isNotesLoading,
    isNotesError,
    isNotesFetching,
    isNotesSuccess,
    isTransactionHistoryLoading,
    isTransactionHistoryError,
    isTransactionHistoryFetching,
    transactionHistoryData,
    transactionMonitoringTableData,
    isTransactionMonitoringLoading,
    isTransactionMonitoringError,
    isTransactionMonitoringFetching,
    isTransactionMonitoringSuccess,
  } = useTransactionDetailsRightColumn(transactionId);

  const documentsTableColumns = getDocumentsTableColumns(
    handleViewDocument,
    handleDeleteDocument,
  );
  const notesTableColumns: any = getNotesTableColumns(handleViewNote);

  return (
    <>
      <Grid2 size={{ xs: 12, md: 6 }}>
        <CommonCard
          customStyles={{
            boxShadow: "none !important",
            border: "1px solid",
            borderColor: "grayscale.200",
            borderRadius: "12px",
            p: { xs: 2, sm: 2.5 },
            bgcolor: "common.white",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              mb: 1.5,
              gap: { xs: 1.5, sm: 0 },
            }}
          >
            <Typography variant="textLgMedium" color="grayscale.800">
              Transaction Monitoring
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: { xs: 1.25, sm: 1.5 },
                py: 0.75,
                borderRadius: "999px",
                border: "1px solid",
                borderColor: "grayscale.200",
                bgcolor: "common.white",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <ShieldIcon sx={{ fontSize: 16, color: "grayscale.600" }} />
              <Typography
                variant="textXs"
                color="grayscale.700"
                sx={{
                  fontSize: { xs: "11px", sm: "12px" },
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: { xs: "100%", sm: 260 },
                }}
              >
                {isTransactionMonitoringLoading ? (
                  <Skeleton variant="text" width={200} height={18} />
                ) : (
                  <>Sumsub ID: {transactionMonitoringTableData[0]?.sumsubid ?? "---"}</>
                )}
              </Typography>
            </Box>
          </Box>
 
          <Box sx={{ width: "100%", height: "1px", bgcolor: "grayscale.100", mb: 2 }} />

          <Box sx={{ overflowX: "auto", width: "100%", minWidth: 300 }}>
            <CustomTable
              columns={TRANSACTION_MONITORING_COLUMNS}
              data={transactionMonitoringTableData}
              isLoading={isTransactionMonitoringLoading}
              isError={isTransactionMonitoringError}
              isFetching={isTransactionMonitoringFetching}
              isSuccess={isTransactionMonitoringSuccess}
              isPagination={false}
            />
          </Box>
        </CommonCard>

        {/* Documents Section */}
        <CommonCard
          customStyles={{
            boxShadow: "none !important",
            border: "1px solid",
            borderColor: "grayscale.200",
            borderRadius: "12px",
            p: { xs: 2, sm: 2.5 },
            bgcolor: "common.white",
            mt: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 0,
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 1.5, sm: 0 },
            }}
          >
            <Typography variant="textLgMedium" color="grayscale.800">
              Documents
            </Typography>
            {/* <Button
            variant="outlined"
            onClick={() => setIsUploadDocumentOpen(true)}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              borderColor: "grayscale.300",
              color: "grayscale.800",
              px: 2,
              py: 0.75,
              minWidth: { xs: "100%", sm: "auto" },
              "&:hover": { borderColor: "grayscale.400", backgroundColor: "grayscale.50" },
            }}
          >
            Add Document
          </Button> */}
          </Box>
          <Box sx={{ width: "100%", height: "1px", bgcolor: "grayscale.200", mb: 2 }}/>

          <Box sx={{ overflowX: "auto", width: "100%", minWidth: 300 }}>
            <CustomTable
              columns={documentsTableColumns}
              data={documentsTableData}
              isLoading={isDocumentsLoading}
              isError={isDocumentsError}
              isSuccess={isDocumentsSuccess}
              isFetching={isDocumentsFetching}
              isPagination={false}
            />
          </Box>
        </CommonCard>

        {/* Notes Section */}
        <CommonCard
          customStyles={{
            boxShadow: "none !important",
            border: "1px solid",
            borderColor: "grayscale.200",
            borderRadius: "12px",
            p: { xs: 2, sm: 2.5 },
            bgcolor: "common.white",
            mt: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1.5,
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 1.5, sm: 0 },
            }}
          >
            <Typography variant="textLgMedium" color="grayscale.800">
              Notes
            </Typography>
            <Button
              variant="outlined"
              onClick={handleOpenAddNote}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                borderColor: "grayscale.300",
                color: "grayscale.800",
                px: 2,
                py: 0.75,
                minWidth: { xs: "100%", sm: "auto" },
                "&:hover": {
                  borderColor: "grayscale.400",
                  backgroundColor: "grayscale.50",
                },
              }}
            >
              Add Note
            </Button>
          </Box>
          <Box
            sx={{
              width: "100%",
              height: "1px",
              bgcolor: "grayscale.200",
              mb: 2,
            }}
          />

          <Box sx={{ overflowX: "auto", width: "100%", minWidth: 600 }}>
            <CustomTable
              columns={notesTableColumns}
              data={notesTableData}
              isLoading={isNotesLoading}
              isError={isNotesError}
              isSuccess={isNotesSuccess}
              isFetching={isNotesFetching}
              isPagination={false}
            />
          </Box>
        </CommonCard>

        {/* History Section */}
        <CommonCard
          customStyles={{
            boxShadow: "none !important",
            border: "1px solid",
            borderColor: "grayscale.200",
            borderRadius: "12px",
            pt: { xs: 2, sm: 1.5 },
            px: { xs: 2, sm: 1.5 },
            pb: { xs: 2, sm: 5.5 },
            bgcolor: "common.white",
            mt: 2,
          }}
        >
          <Typography
            variant="textLgMedium"
            color="grayscale.800"
            sx={{ mb: 5 }}
          >
            History
          </Typography>
          <Box
            sx={{
              width: "100%",
              height: "1px",
              bgcolor: "grayscale.200",
              mb: 4,
            }}
          />

          <Box sx={{ position: "relative", pl: 0, maxHeight: "40vh" }}>
            <Box
              sx={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 10,
                width: "1px",
                bgcolor: "grayscale.200",
                zIndex: 0,
              }}
            />
            {(isTransactionHistoryLoading || isTransactionHistoryFetching) && (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <CircularProgress size={28} />
              </Box>
            )}

            {isTransactionHistoryError && (
              <Box sx={{ py: 4 }} textAlign="center">
                <Typography color="error.main" variant="textSm">
                  Failed to load transaction history. Please try again.
                </Typography>
              </Box>
            )}

            {!isTransactionHistoryLoading &&
              !isTransactionHistoryFetching &&
              !isTransactionHistoryError &&
              transactionHistoryData?.data?.length === 0 && (
                <Box sx={{ py: 4 }}>
                  <Typography variant="textSm" color="grayscale.600">
                    No transaction history found.
                  </Typography>
                </Box>
              )}

            {!isTransactionHistoryLoading &&
              !isTransactionHistoryFetching &&
              !isTransactionHistoryError &&
              transactionHistoryData?.data?.length > 0 &&
              transactionHistoryData?.data?.map((item: any, index: any) => (
                <Box
                  key={item.id}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1,
                    position: "relative",
                    mb:
                      index !== transactionHistoryData?.data?.length - 1
                        ? 2
                        : 0,
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flexShrink: 0,
                      pt: 0.5,
                      zIndex: 1,
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        bgcolor: "grayscale.100",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          bgcolor: "common.black",
                        }}
                      />
                    </Box>
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                        gap: 2,
                      }}
                    >
                      <Typography variant="textSmBold" color="primary.main">
                        {item.fromStatus} <span> ---- </span> {item.toStatus}
                      </Typography>
                      <Typography
                        variant="textSm"
                        color="grayscale.600"
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        {/* {item.createdAt}  */}
                        {otherDateFormat(
                          item.createdAt,
                          DATE_TIME_FORMATS.DD_MMM_YYYY_KEBAB_12H_TIME,
                        )}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      {/* {item.comments.map((comment: string, idx: number) => (
                    <Typography key={idx} variant="textMd" color="grayscale.800" sx={{ lineHeight: 1.5, display: "block" }}>
                      {comment}
                    </Typography>
                  ))} */}
                      <Typography
                        variant="textSm"
                        color="primary.light"
                        sx={{ lineHeight: 1.5, display: "block" }}
                      >
                        official comment: {item.info.officialComment ?? "---"}
                      </Typography>
                      <Typography
                        variant="textSm"
                        color="primary.light"
                        sx={{ lineHeight: 1.5, display: "block" }}
                      >
                        comment for client:{" "}
                        {item.info.commentForClient ?? "---"}
                      </Typography>
                    </Box>
                    <Typography
                      variant="textXs"
                      color="grayscale.500"
                      sx={{ lineHeight: 1.5 }}
                    >
                      by: {item.triggeredBy}
                    </Typography>
                    {index !== transactionHistoryData?.data?.length - 1 && (
                      <Box
                        sx={{
                          width: "100%",
                          height: "1px",
                          bgcolor: "grayscale.200",
                          mt: 2,
                        }}
                      />
                    )}
                  </Box>
                </Box>
              ))}
          </Box>
        </CommonCard>
      </Grid2>

      <TransactionDetailsRightColumnModals
        isUploadDocumentOpen={isUploadDocumentOpen}
        setIsUploadDocumentOpen={setIsUploadDocumentOpen}
        uploadDocumentMethods={uploadDocumentMethods}
        handleUploadDocumentSubmit={handleUploadDocumentSubmit}
        isAddNoteOpen={isAddNoteOpen}
        setIsAddNoteOpen={setIsAddNoteOpen}
        noteDescription={noteDescription}
        setNoteDescription={setNoteDescription}
        handleAddNoteSubmit={handleAddNoteSubmit}
        isAddingNote={isAddingNote}
        handleOpenAddNote={handleOpenAddNote}
        handleViewNote={handleViewNote}
        handleCloseNoteModal={handleCloseNoteModal}
        viewNoteContent={viewNoteContent}
        isViewDocumentOpen={isViewDocumentOpen}
        viewDocumentUrl={viewDocumentUrl}
        isViewDocumentLoading={isViewDocumentLoading}
        closeViewDocumentModal={closeViewDocumentModal}
        isDeleteDocumentModalOpen={isDeleteDocumentModalOpen}
        closeDeleteDocumentModal={closeDeleteDocumentModal}
        handleConfirmDeleteDocument={handleConfirmDeleteDocument}
        isDeletingDocument={isDeletingDocument}
      />
    </>
  );
};

export default TransactionDetailsRightColumn;
