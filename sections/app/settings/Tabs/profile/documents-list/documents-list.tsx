"use client";
import {
  CustomTable,
  CommonSearch,
  ChildrenCard,
  BoxLayout,
} from "@root/components";
import useDocumentsList from "./use-documents-list";
import { getDocumentsColumns } from "./documents-list.data";
import { UploadDocumentModal } from "./upload-documents-modal";
import { DeleteDocumentsModal } from "./delete-documents-modal";
import { ViewDocumentModal } from "./view-document-modal";

const DocumentsList = () => {
  const {
    setSearchBy,
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleSubmitDocuments,
    modalMethods,
    documentsData,
    isLoading,
    isError,
    isSuccess,
    isFetching,
    isUploading,
    currentPage,
    totalPages,
    handlePageChange,
    handleSortByChange,
    isDeleteModalOpen,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete,
    isDeleting,
    isViewModalOpen,
    selectedDocument,
    handleViewDocument,
    handleCloseViewModal,
    documentEntityType,
    documentEntityId,
  } = useDocumentsList();

  const documentsColumns = getDocumentsColumns(
    handleOpenDeleteModal,
    handleViewDocument
  );

  return (
    <>
      <ChildrenCard
        title="Documents"
        subtitle="Manage and preview your previously uploaded documents."
        actionBtn
        actionBtnTitle="Upload Documents"
        actionBtnProps={{
          variant: "contained",
          onClick: handleOpenModal,
          sx: {
            width: { xs: "100%", sm: "auto" },
            backgroundColor: "primary.main",
            color: "white",
            "&:hover": {
              backgroundColor: "primary.dark",
            },
          },
        }}
      >
        <BoxLayout customStyles={{ mb: 2 }}>
          <CommonSearch
            setSearchBy={setSearchBy}
            label="Search..."
            startAdornment
            endAdornment={false}
          />
        </BoxLayout>
        <CustomTable
          columns={documentsColumns}
          data={documentsData}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
          isFetching={isFetching}
          isPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onSortByChange={handleSortByChange}
          showSerialNo={true}
          serialNoTitle="Sr"
        />
      </ChildrenCard>

      <UploadDocumentModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitDocuments}
        methods={modalMethods}
        isUploading={isUploading}
      />

      <DeleteDocumentsModal
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      <ViewDocumentModal
        open={isViewModalOpen}
        onClose={handleCloseViewModal}
        document={selectedDocument}
        entityType={documentEntityType}
        entityId={documentEntityId}
      />
    </>
  );
};

export default DocumentsList;
