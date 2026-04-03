"use client";
import {
  CustomModal,
  FormProvider,
  RHFTextField,
  SearchableSelect,
  RhfTimePicker,
  BoxLayout,
  StackLayout,
  CustomTypography,
  CommonDivider,
} from "@root/components";
import { useForm } from "react-hook-form";
import type { EditScheduleModalProps } from "./edit-schedule-modal.interface";
import {
  CURRENCY_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  FREQUENCY_OPTIONS,
} from "./edit-schedule-modal.data";

const EditScheduleModal: React.FC<EditScheduleModalProps> = ({
  open,
  onClose,
  rowData,
}) => {
  const methods = useForm({
    defaultValues: {
      sourceAccount: rowData?.sourceAccount || "John Smith",
      currency: rowData?.currency || "EUR",
      paymentMethod: rowData?.method || "SWIFT",
      startDate: null,
      endDate: null,
      frequency: "Monthly",
    },
  });

  const handleUpdate = () => {
    onClose();
  };

  const handleCancel = () => {
    methods.reset();
    onClose();
  };

  const subtotal = 1600.00;
  const fees = 50;
  const totalAmount = subtotal + fees;

  return (
    <CustomModal
      open={open}
      onClose={handleCancel}
      title="Edit Scheduled Payout"
      acceptText="Update"
      rejectText="Cancel"
      onAccept={methods.handleSubmit(handleUpdate)}
      onReject={handleCancel}
      acceptButtonProps={{
        sx: {
          bgcolor: "grayscale.900",
          color: "common.white",
          "&:hover": {
            bgcolor: "grayscale.800",
          },
        },
      }}
      maxWidth="sm"
    >
      <FormProvider methods={methods}>
        <BoxLayout>
          <StackLayout direction="row" spacing={2} customStyles={{ mb: 2 }}>
            <BoxLayout customStyles={{ flex: 1 }}>
              <RHFTextField
                name="sourceAccount"
                label="Source Account"
                fullWidth
                size="small"
                sx={{ backgroundColor: "grayscale.200", borderRadius: 2 }}
              />
            </BoxLayout>
            <BoxLayout customStyles={{ flex: 1 }}>
              <SearchableSelect
                name="currency"
                label="Currency"
                options={CURRENCY_OPTIONS}
                getOptionLabel={(option) => option?.label || option}
                isOptionEqualToValue={(option, value) => option?.value === value?.value}
                fullWidth
                size="small"
                sx={{ backgroundColor: "grayscale.200", borderRadius: 1 }}
              />
            </BoxLayout>
            <BoxLayout customStyles={{ flex: 1 }}>
              <SearchableSelect
                name="paymentMethod"
                label="Payment Method"
                options={PAYMENT_METHOD_OPTIONS}
                getOptionLabel={(option) => option?.label || option}
                isOptionEqualToValue={(option, value) => option?.value === value?.value}
                fullWidth
                size="small"
                sx={{ backgroundColor: "grayscale.200", borderRadius: 1 }}
              />
            </BoxLayout>
          </StackLayout>

          <StackLayout direction="row" spacing={2} customStyles={{ mb: 3 }}>
            <BoxLayout customStyles={{ flex: 1 }}>
              <RhfTimePicker
                name="startDate"
                label="Start Date"
                required={false}
                fullWidth
              />
            </BoxLayout>
            <BoxLayout customStyles={{ flex: 1 }}>
              <RhfTimePicker
                name="endDate"
                label="End Date"
                required={false}
                fullWidth
              />
            </BoxLayout>
            <BoxLayout customStyles={{ flex: 1 }}>
              <SearchableSelect
                name="frequency"
                label="Frequency Type"
                options={FREQUENCY_OPTIONS}
                getOptionLabel={(option) => option?.label || option}
                isOptionEqualToValue={(option, value) => option?.value === value?.value}
                fullWidth
              />
            </BoxLayout>
          </StackLayout>

          <BoxLayout
            customStyles={{
              mt: 3,
              p: 2,
              bgcolor: "grayscale.100",
              borderRadius: "8px",
            }}
          >
            <StackLayout spacing={1.5}>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSm" color="grayscale.500">
                  Subtotal
                </CustomTypography>
                <CustomTypography variant="textSm" color="grayscale.500">
                  €{subtotal.toFixed(2)}
                </CustomTypography>
              </BoxLayout>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSm" color="grayscale.500">
                  Fees
                </CustomTypography>
                <CustomTypography variant="textSm" color="grayscale.500">
                  €{fees}
                </CustomTypography>
              </BoxLayout>
              <CommonDivider customStyles={{ borderColor: "gray.300", my: 1 }} />
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <CustomTypography variant="textSmMedium" color="primary.dark">
                  Sub Total
                </CustomTypography>
                <CustomTypography variant="textSmMedium" color="primary.dark">
                  €{totalAmount.toFixed(2)}
                </CustomTypography>
              </BoxLayout>
            </StackLayout>
          </BoxLayout>
        </BoxLayout>
      </FormProvider>
    </CustomModal>
  );
};

export default EditScheduleModal;

