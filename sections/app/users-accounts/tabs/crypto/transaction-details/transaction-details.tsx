"use client";

import {
  Alerts,
  BasicCard,
  BoxLayout,
  Button,
  ChipStatus,
  CommonDivider,
  ContainerGridLayout,
  CustomTable,
  CustomTypography,
  ItemGridLayout,
} from "@root/components";
import {
  amount,
  beneficiary,
  comment,
  CRYPTO_TRANSACTION_DOCUMENTS_COLUMNS,
  description,
  MOCK_CRYPTO_TRANSACTION_DOCUMENTS,
  network,
  sender,
} from "./transaction-details.data";
import { transactionDetailsStyles as styles } from "./transaction-details.styles";
import UploadDocumentModal from "./upload-document-modal";
import useTransactionDetails from "./use-transaction-details";

const DetailRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <BoxLayout customStyles={styles.detailRow}>
    <CustomTypography variant="textSm" customStyles={styles.labelText}>
      {label}
    </CustomTypography>
    <CustomTypography
      variant="textSm"
      customStyles={{ ...styles.valueText, wordBreak: "break-all" }}
    >
      {value || "-"}
    </CustomTypography>
  </BoxLayout>
);

const TransactionDetailsPage = () => {
  const {
    transactionId,
    isDocumentModalOpen,
    viewDocument,
    documentToDeleteId,
    isDeleting,
    handleViewDocument,
    handleCloseDocumentModal,
    handleOpenDeleteModal,
    handleConfirmDelete,
    setViewDocument,
    setIsDocumentModalOpen,
    handleCloseDeleteModal,
  } = useTransactionDetails();

  return (
    <ContainerGridLayout spacing={2} customStyles={{ mt: 2 }}>
      <ItemGridLayout xs={12}>
        <BoxLayout customStyles={styles.headerRow}>
          <CustomTypography variant="xlBold">{transactionId}</CustomTypography>
          <ChipStatus
            label="On Hold By Compliance"
            type="warning"
            size="small"
            isCapital={false}
          />
        </BoxLayout>
      </ItemGridLayout>

      <ItemGridLayout xs={12} md={6}>
        <BasicCard customStyles={styles.cardContainer}>
          <CustomTypography variant="textLgMedium" customStyles={styles.title}>
            Details
          </CustomTypography>

          <BoxLayout customStyles={styles.sectionBox}>
            <CustomTypography variant="textLgMedium">
              Sender Detail
            </CustomTypography>
            <DetailRow label="Customer" value={sender.customer} />
            <DetailRow label="Wallet Address" value={sender.walletAddress} />
            <DetailRow label="Wallet Network" value={sender.walletNetwork} />
            <DetailRow label="Coin" value={sender.coin} />
          </BoxLayout>

          <BoxLayout customStyles={styles.sectionBox}>
            <CustomTypography variant="textLgMedium">
              Beneficiary Details
            </CustomTypography>
            <DetailRow label="Name" value={beneficiary.name} />
            <DetailRow label="Wallet Address" value={beneficiary.walletAddress} />
            <DetailRow label="Wallet Network" value={beneficiary.walletNetwork} />
            <DetailRow label="Coin" value={beneficiary.coin} />
          </BoxLayout>

          <BoxLayout customStyles={styles.sectionBox}>
            <CustomTypography variant="textLgMedium">
              Description
            </CustomTypography>
            <CustomTypography
              variant="textSm"
              customStyles={styles.valueText}
            >
              {description}
            </CustomTypography>
          </BoxLayout>

          <BoxLayout customStyles={styles.sectionBox}>
            <BoxLayout
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={1}
            >
              <CustomTypography variant="textLgMedium">
                Network
              </CustomTypography>
              <BoxLayout display="flex" alignItems="center" gap={1}>
                <CustomTypography variant="textSm">
                  {network}
                </CustomTypography>
                <ChipStatus label="Debit" type="error" size="small" />
                <CustomTypography variant="textSmMedium">
                  {amount}
                </CustomTypography>
              </BoxLayout>
            </BoxLayout>
          </BoxLayout>
        </BasicCard>
      </ItemGridLayout>

      <ItemGridLayout xs={12} md={6}>
        <BasicCard customStyles={styles.cardContainer}>
          <CustomTypography variant="xlBold">
            Comment
          </CustomTypography>
          <CommonDivider/>
          <BoxLayout customStyles={styles.commentContent}>
            <CustomTypography variant="textSm" color="grayscale.500">
              {comment}
            </CustomTypography>
          </BoxLayout>
        </BasicCard>

        <BasicCard customStyles={{ ...styles.cardContainer, mt: 2 }}>
          <BoxLayout customStyles={styles.documentsHeader}>
            <CustomTypography variant="textLgMedium" customStyles={styles.title}>
              Documents
            </CustomTypography>
            <Button
              variant="outlined"
              size="small"
              onClick={() => {
                setViewDocument(null);
                setIsDocumentModalOpen(true);
              }}
            >
              Add Document
            </Button>
          </BoxLayout>
          <BoxLayout customStyles={styles.tableContainer}>
            <CustomTable
              columns={CRYPTO_TRANSACTION_DOCUMENTS_COLUMNS(
                handleViewDocument,
                handleOpenDeleteModal
              )}
              data={MOCK_CRYPTO_TRANSACTION_DOCUMENTS}
              isLoading={false}
              isError={false}
              isSuccess={true}
              isFetching={false}
              isPagination={false}
              showSerialNo={false}
            />
          </BoxLayout>
        </BasicCard>
      </ItemGridLayout>

      <UploadDocumentModal
        open={isDocumentModalOpen}
        onClose={handleCloseDocumentModal}
        transactionId={transactionId}
        mode={viewDocument ? "view" : "upload"}
        viewDocument={
          viewDocument
            ? {
                documentUrl: viewDocument.documentUrl,
                documentName: viewDocument.documentName,
              }
            : null
        }
      />

      <Alerts
        open={!!documentToDeleteId}
        onClose={handleCloseDeleteModal}
        type="delete"
        title="Delete Document"
        message="Are you sure you want to delete this document? This action cannot be undone."
        acceptText="Delete"
        rejectText="Cancel"
        onAccept={handleConfirmDelete}
        onReject={handleCloseDeleteModal}
        isLoading={isDeleting}
        acceptButtonProps={{ color: "error" }}
      />
    </ContainerGridLayout>
  );
};

export default TransactionDetailsPage;
