"use client";
import {
  CustomModal,
  BoxLayout,
  StackLayout,
  CustomTypography,
  Button,
} from "@root/components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import type { PaymentSuccessModalProps } from "./payment-success-modal.interface";
import { paymentSuccessModalStyles } from "./payment-success-modal.styles";

const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({
  open,
  onClose,
  isScheduled,
  onViewListing,
  onMakeAnotherPayment,
  paymentType,
}) => {
  const message = isScheduled
    ? "You have successfully scheduled a payment"
    : paymentType === "payout"
      ? "You have successfully made a payment"
      : "You have successfully transfered ";

  const viewButtonText = isScheduled ? "View Scheduled Payment" : "View Transaction";

  return (
    <CustomModal open={open} onClose={onClose} hideFooter maxWidth="sm" title="">
      <BoxLayout customStyles={paymentSuccessModalStyles?.container}>
        <BoxLayout customStyles={paymentSuccessModalStyles?.iconContainer}>
          <CheckCircleIcon sx={paymentSuccessModalStyles?.icon} />
        </BoxLayout>

        <CustomTypography variant="h5" customStyles={paymentSuccessModalStyles?.title}>
          Success
        </CustomTypography>

        <CustomTypography variant="body1" customStyles={paymentSuccessModalStyles?.message}>
          {message}
        </CustomTypography>

        <StackLayout direction="row" spacing={2} customStyles={paymentSuccessModalStyles?.buttonsContainer}>
          <Button
            variant="outlined"
            fullWidth
            onClick={onViewListing}
            sx={paymentSuccessModalStyles?.viewButton}
          >
            {viewButtonText}
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={onMakeAnotherPayment}
            sx={paymentSuccessModalStyles?.makeAnotherButton}
          >
            Make Another Payment
          </Button>
        </StackLayout>
      </BoxLayout>
    </CustomModal>
  );
};

export default PaymentSuccessModal;


