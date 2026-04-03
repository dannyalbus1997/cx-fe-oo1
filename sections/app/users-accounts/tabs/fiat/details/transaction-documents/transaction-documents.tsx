"use client";
import { BasicCard, CustomTable, BoxLayout, Button, CustomTypography, Alerts } from "@root/components";
import { TRANSACTION_DOCUMENTS_COLUMNS } from "./transaction-documents.data";
import { transactionDocumentStyles } from "./transaction-document.styles";
import useTransactionDocuments from "./use-transaction-documents";
import AddDocumentModal from "./add-document-modal";

const TransactionDocuments = () => {
    const {
        setIsAddDocumentOpenModal,
        isAddDocumentOpenModal,
        handleCloseDeleteModal,
        isDeleteDocumentModal,
        handleOpenDeleteModal,
        handleConfirmDelete,
        isFetching,
        isDeleting,
        documents,
        isSuccess,
        isLoading,
        isError,
    } = useTransactionDocuments();

    return (
        <BasicCard customStyles={transactionDocumentStyles?.card}>
            <BoxLayout customStyles={transactionDocumentStyles?.headerContainer}>
                <CustomTypography variant="textLgMedium" fontWeight={800}>Documents</CustomTypography>
                <Button
                    variant="outlined"
                    size="small"
                    onClick={() => setIsAddDocumentOpenModal(true)}
                >
                    Add Documents
                </Button>
            </BoxLayout>
            <BoxLayout customStyles={transactionDocumentStyles?.tableContainer}>
                <CustomTable
                    columns={TRANSACTION_DOCUMENTS_COLUMNS(handleOpenDeleteModal)}
                    isFetching={isFetching}
                    isSuccess={isSuccess}
                    isLoading={isLoading}
                    isPagination={false}
                    showSerialNo={false}
                    isError={isError}
                    data={documents?.data?.records ?? []}
                />
            </BoxLayout>

            {isAddDocumentOpenModal && <AddDocumentModal
                isAddDocumentOpenModal={isAddDocumentOpenModal}
                setIsAddDocumentOpenModal={setIsAddDocumentOpenModal}
            />}

            {isDeleteDocumentModal && <Alerts
                open={isDeleteDocumentModal}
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
            />}
        </BasicCard>
    );
};

export default TransactionDocuments;
