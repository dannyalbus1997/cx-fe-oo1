"use client";

import React, { useState, useEffect } from "react";
import {
  BoxLayout,
  CustomModal,
  CommonTextField,
  Button,
  CustomTypography,
} from "@root/components";

interface MarkAsPaidModalProps {
  open: boolean;
  onClose: () => void;
  invoiceNumber: string;
  onConfirm: (referenceMessage: string) => void;
}

const MarkAsPaidModal: React.FC<MarkAsPaidModalProps> = ({
  open,
  onClose,
  invoiceNumber,
  onConfirm,
}) => {
  const [referenceMessage, setReferenceMessage] = useState("");
  const [invoiceNum, setInvoiceNum] = useState(invoiceNumber);

  useEffect(() => {
    setInvoiceNum(invoiceNumber);
  }, [invoiceNumber]);

  const handleConfirm = () => {
    onConfirm(referenceMessage);
    setReferenceMessage("");
    setInvoiceNum("");
    onClose();
  };

  const handleClose = () => {
    setReferenceMessage("");
    setInvoiceNum(invoiceNumber);
    onClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Mark Invoice as Paid"
      hideFooter={true}
      maxWidth="sm"
      titleProps={{
        sx: {
          fontSize: "18px",
          fontWeight: 600,
          color: "grayscale.800",
          lineHeight: "21px",
        },
      }}
    >
      <BoxLayout
        customStyles={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          paddingTop: "0px",
        }}
      >
        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <CustomTypography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              color: "grayscale.900",
            }}
          >
            Invoice Number
          </CustomTypography>
          <CommonTextField
            value={invoiceNum}
            placeholder="Enter invoice number"
            onChangeHandler={(value) => setInvoiceNum(value as string)}
            fullWidth
            size="small"
            sx={{
              "& .MuiInputBase-root": {
                backgroundColor: "background.paper",
              },
              "& .MuiInputBase-input": {
                fontSize: "16px",
                fontWeight: 400,
                color: "grayscale.800",
                "&::placeholder": {
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "grayscale.400",
                },
              },
            }}
          />
        </BoxLayout>

        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <CustomTypography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              color: "grayscale.800",
            }}
          >
            Reference Message
          </CustomTypography>
          <CommonTextField
            multiline
            rows={4}
            placeholder="Write your message here..."
            value={referenceMessage}
            onChangeHandler={(value) => setReferenceMessage(value as string)}
            fullWidth
            size="small"
            sx={{
              "& .MuiInputBase-root": {
                backgroundColor: "background.paper",
              },
              "& .MuiInputBase-input": {
                fontSize: "16px",
                fontWeight: 400,
                color: "grayscale.800",
                "&::placeholder": {
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "grayscale.400",
                  fontStyle: "italic",
                },
              },
            }}
          />
        </BoxLayout>

        <BoxLayout
          customStyles={{
            display: "flex",
            flexDirection: "row",
            gap: "12px",
            marginTop: "8px",
          }}
        >
          <Button
            variant="outlined"
            onClick={handleClose}
            fullWidth
            sx={{
              backgroundColor: "common.white",
              color: "grayscale.800",
              borderColor: "grayscale.300",
              fontSize: "16px",
              fontWeight: 500,
              textTransform: "none",
              padding: "10px 24px",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "common.white",
                borderColor: "grayscale.400",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirm}
            fullWidth
            sx={{
              backgroundColor: "grayscale.900",
              color: "common.white",
              fontSize: "16px",
              fontWeight: 500,
              textTransform: "none",
              padding: "10px 24px",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "grayscale.800",
              },
            }}
          >
            Confirm
          </Button>
        </BoxLayout>
      </BoxLayout>
    </CustomModal>
  );
};

export default MarkAsPaidModal;
