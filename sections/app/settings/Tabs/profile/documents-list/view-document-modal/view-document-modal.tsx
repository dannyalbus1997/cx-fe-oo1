"use client";
import { Box, CircularProgress } from "@mui/material";
import { CustomModal } from "@root/components";
import { useEffect, useState } from "react";
import { useLazyViewDocumentQuery } from "@root/services/profile-api";
import toast from "react-hot-toast";
import { config } from "@root/config";
import { GLOBAL_BASE_IMAGE_URL } from "@root/utils/config/env";

interface ViewDocumentModalProps {
  open: boolean;
  onClose: () => void;
  document: {
    id: string;
    documentName: string;
    docUrl?: string;
  } | null;
  entityType: string;
  entityId: string;
}

const ViewDocumentModal = ({
  open,
  onClose,
  document,
  entityType,
  entityId,
}: ViewDocumentModalProps) => {
  const [documentUrl, setDocumentUrl] = useState<string | null>(null);
  const [viewDocument, { isLoading, isError }] = useLazyViewDocumentQuery();

  useEffect(() => {
    if (open && document?.id && entityType && entityId) {
      // Reset state when modal opens
      setDocumentUrl(null);
      
      // Fetch document URL (API requires documentId, entityType, entityId)
      viewDocument({ documentId: document.id, entityType, entityId })
        .unwrap()
        .then((response:any) => {
          // Handle both response.url and response.data.url structures
          let url = response?.url || response?.data?.url;
          
          if (url) {
            // If URL is relative, construct full URL
            if (!url.startsWith("http://") && !url.startsWith("https://")) {
              // Use GLOBAL_BASE_IMAGE_URL if available, otherwise use API_URL as fallback
              const baseUrl = (GLOBAL_BASE_IMAGE_URL || config.API_URL || "").replace(/\/$/, "");
              const imagePath = url.replace(/^\//, "");
              if (baseUrl) {
                url = `${baseUrl}/${imagePath}`;
              }
            }
            setDocumentUrl(url);
            toast.success("Document loaded successfully");
          } else {
            toast.error("Document URL not found in response");
          }
        })
        .catch((err) => {
          toast.error(
            err?.data?.message ?? err?.message ?? "Failed to load document"
          );
        });
    } else if (!open) {
      // Reset when modal closes
      setDocumentUrl(null);
    }
  }, [open, document?.id, entityType, entityId, viewDocument]);

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="View Document"
      hideFooter={true}
      maxWidth="lg"
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
          minHeight: "400px",
        }}
      >
        {isLoading ? (
          <CircularProgress />
        ) : isError ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "400px",
              color: "error.main",
            }}
          >
            Failed to load document
          </Box>
        ) : documentUrl ? (
          (() => {
            const name = document?.documentName ?? "";
            const isPdf =
              name.toLowerCase().endsWith(".pdf") ||
              documentUrl.toLowerCase().includes(".pdf");
            if (isPdf) {
              return (
                <Box
                  component="iframe"
                  src={documentUrl}
                  title={name || "Document"}
                  sx={{
                    width: "100%",
                    minHeight: "70vh",
                    border: "none",
                    borderRadius: 1,
                  }}
                />
              );
            }
            return (
              <Box
                component="img"
                src={documentUrl}
                alt={name || "Document"}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                  borderRadius: 1,
                }}
              />
            );
          })()
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "400px",
              color: "grayscale.500",
            }}
          >
            Document not available
          </Box>
        )}
      </Box>
    </CustomModal>
  );
};

export default ViewDocumentModal;

