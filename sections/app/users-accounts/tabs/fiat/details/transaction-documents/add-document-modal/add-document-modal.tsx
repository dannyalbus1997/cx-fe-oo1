"use client";
import {
    BoxLayout,
    CustomModal,
    CustomTypography,
    FormProvider,
    IconButton,
    CommonLinearProgress,
    UploadFolderIcon,
} from "@root/components";
import DeleteUploadIcon from "@root/components/icons/DeleteUploadIcon";
import UploadIcon from "@root/components/icons/UploadIcon";
import { useAddDocument } from "./use-add-document";
import { addDocumentModalStyles } from "./add-document-modal.styles";

export default function AddDocumentModal(props: any) {
    const { isAddDocumentOpenModal, setIsAddDocumentOpenModal } = props;

    const {
        methods,
        handleFormSubmit,
        isPostingDocument,
        uploadedFile,
        uploadProgress,
        isDragging,
        handleFileChange,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleRemoveFile,
        getFileFormat,
        formatFileSize,
    } = useAddDocument({
        onClose: () => setIsAddDocumentOpenModal(false),
    });

    return (
        <CustomModal
            open={isAddDocumentOpenModal}
            onClose={() => setIsAddDocumentOpenModal(false)}
            title="Upload Document"
            onAccept={handleFormSubmit}
            acceptText="Submit"
            rejectText="Cancel"
            acceptButtonProps={{ color: "primary" }}
            acceptButtonDisabled={!uploadedFile || isPostingDocument}
            maxWidth="sm"
        >
            <FormProvider methods={methods} onSubmit={handleFormSubmit}>
                <BoxLayout customStyles={addDocumentModalStyles.container}>
                    <CustomTypography
                        variant="textSm"
                        customStyles={addDocumentModalStyles.attachmentLabel}
                    >
                        Attachment
                    </CustomTypography>
                    <BoxLayout
                        component="div"
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => {
                            const input =
                                document.getElementById(
                                    "modal-file-upload",
                                );
                            input?.click();
                        }}
                        customStyles={addDocumentModalStyles.dropZone(isDragging)}
                    >
                        <input
                            type="file"
                            id="modal-file-upload"
                            accept="application/pdf,image/jpeg,image/png,image/jpg"
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                        />
                        <UploadFolderIcon width="48px" height="48px" />
                        <CustomTypography
                            variant="textSm"
                            customStyles={addDocumentModalStyles.dragText}
                        >
                            Drag & drop files or Browse
                        </CustomTypography>
                        <CustomTypography
                            variant="textXs"
                            customStyles={addDocumentModalStyles.dragSubText}
                        >
                            Max size: 3MB. Supported: JPG, PNG and PDF
                        </CustomTypography>
                    </BoxLayout>

                    {uploadedFile && (
                        <BoxLayout
                            customStyles={addDocumentModalStyles.uploadedFileContainer}
                        >
                            <BoxLayout
                                customStyles={addDocumentModalStyles.uploadedFileContent}
                            >
                                <UploadIcon width="42px" height="44px" />
                                <BoxLayout customStyles={addDocumentModalStyles.uploadedFileDetails}>
                                    <CustomTypography
                                        variant="textSm"
                                        customStyles={addDocumentModalStyles.fileName}
                                    >
                                        {uploadedFile.name}
                                    </CustomTypography>

                                    <CustomTypography
                                        variant="textXs"
                                        customStyles={addDocumentModalStyles.fileFormat}
                                    >
                                        File Format:
                                        {getFileFormat(uploadedFile)}
                                    </CustomTypography>
                                    <CustomTypography
                                        variant="textXs"
                                        customStyles={addDocumentModalStyles.fileSize}
                                    >
                                        File Size:
                                        {formatFileSize(uploadedFile.size)}
                                    </CustomTypography>
                                    {uploadProgress > 0 &&
                                        uploadProgress < 100 && (
                                            <CommonLinearProgress
                                                variant="determinate"
                                                value={uploadProgress}
                                                customStyles={addDocumentModalStyles.progressBar}
                                            />
                                        )}
                                </BoxLayout>
                            </BoxLayout>
                            <IconButton
                                onClick={handleRemoveFile}
                                sx={addDocumentModalStyles.deleteButton}
                                size="small"
                                icon={
                                    <DeleteUploadIcon
                                        width="24px"
                                        height="24px"
                                    />
                                }
                            />
                        </BoxLayout>
                    )}
                </BoxLayout>
            </FormProvider>
        </CustomModal>
    );
}
