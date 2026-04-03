"use client";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import {
  Alerts,
  Button,
  BoxLayout,
  StackLayout,
  CustomTable,
  CommonSearch,
  CustomSkeleton,
  ItemGridLayout,
  CustomTypography,
  ContainerGridLayout,
} from "@root/components";
import StepperHeader from "../stepper-header";
import { EditBeneficiaryModal } from "./edit-beneficiary-modal";
import { AddBeneficiariesModal } from "./add-beneficiaries-modal";
import {
  BENEFICIARY_TABLE_COLUMNS,
  beneficiaryOptions,
  cardsData,
} from "./payment-details.data";

import usePaymentDetails from "./use-payment-details";
import { paymentDetailsStyles } from "./payment-details.styles";
import AddManually from "./add-manually";

const PaymentDetailsUploadFile = ({ massPayoutId }: { massPayoutId: string }) => {
  const { setValue } = useFormContext();
  const {
    massPayoutId: massPayoutIdFromHook,
    isError,
    isSuccess,
    isLoading,
    isFetching,
    cardsStats,
    totalPages,
    handleSearch,
    beneficiaryToDelete,
    handleConfirmDelete,
    selectedBeneficiary,
    isDeletingBeneficiary,
    beneficiariesDataList,
    handleAddBeneficiaries,
    setBeneficiaryToDelete,
    handleUpdateBeneficiary,
    isAddBeneficiaryModalOpen,
    isEditBeneficiaryModalOpen,
    setIsAddBeneficiaryModalOpen,
    canContinueFromPaymentDetails,
    handleOpenEditBeneficiaryModal,
    handleCloseEditBeneficiaryModal,
  } = usePaymentDetails(massPayoutId);

  useEffect(() => {
    setValue("paymentDetailsCanContinue", canContinueFromPaymentDetails);
  }, [canContinueFromPaymentDetails, setValue]);

  return (
    <BoxLayout>
      <StepperHeader
        title="Data Validation"
        subTitle="Review beneficiary details, payment information, and amounts before proceeding."
      />

      <ContainerGridLayout spacing={2}>
        {cardsData(cardsStats)?.map((card: any) => (
          <ItemGridLayout key={card.id} xs={12} md={4}>
            {isLoading ? <CustomSkeleton width={"100%"} height={100} /> : <BoxLayout customStyles={paymentDetailsStyles?.card}>
              <BoxLayout customStyles={paymentDetailsStyles?.cardIconWrapper}>
                <card.Icon
                  iconColor="primary.800"
                  height="21px"
                  width="21px"
                />
              </BoxLayout>
              <BoxLayout customStyles={paymentDetailsStyles?.cardContent}>
                <CustomTypography
                  variant="textSmMedium"
                  color="grayscale.400"
                  customStyles={paymentDetailsStyles?.cardTitle}
                >
                  {card?.title}
                </CustomTypography>
                <CustomTypography variant="xsBold" color="grayscale.800">
                  {card?.value}
                </CustomTypography>
              </BoxLayout>
            </BoxLayout>}
          </ItemGridLayout>
        ))}
      </ContainerGridLayout>

      <BoxLayout customStyles={paymentDetailsStyles?.tableSection}>
        <StackLayout direction="row" spacing={2} justifyContent="space-between" customStyles={{ mb: 2 }}>
          <CommonSearch placeholder="Search..." backgroundColor="white" setSearchBy={handleSearch} />
          <Button
            variant="contained"
            color="primary"
            onClick={() => setIsAddBeneficiaryModalOpen(true)}
            size="small"
            sx={paymentDetailsStyles?.addBeneficiaryButton}
          >
            Add Beneficiary
          </Button>
        </StackLayout>

        <CustomTable
          columns={BENEFICIARY_TABLE_COLUMNS(handleOpenEditBeneficiaryModal, setBeneficiaryToDelete)}
          data={beneficiariesDataList}
          isFetching={isFetching}
          totalPages={totalPages}
          serialNoTitle="Sr. No."
          isLoading={isLoading}
          isSuccess={isSuccess}
          isPagination={false}
          showSerialNo={true}
          isError={isError}
        />
      </BoxLayout>

      {isAddBeneficiaryModalOpen &&
        <AddBeneficiariesModal
          open={isAddBeneficiaryModalOpen}
          onClose={() => setIsAddBeneficiaryModalOpen(false)}
          onAdd={handleAddBeneficiaries}
          beneficiaryOptions={beneficiaryOptions}
          massPayoutId={massPayoutIdFromHook}
        />
      }

      {isEditBeneficiaryModalOpen && (
        <EditBeneficiaryModal
          open={isEditBeneficiaryModalOpen}
          onClose={handleCloseEditBeneficiaryModal}
          onUpdate={handleUpdateBeneficiary}
          beneficiary={selectedBeneficiary}
          massPayoutId={massPayoutIdFromHook}
        />
      )}

      {!!beneficiaryToDelete && <Alerts
        open={!!beneficiaryToDelete}
        type="delete"
        title="Delete Beneficiary"
        message="Are you sure you want to delete this beneficiary? This action cannot be undone."
        onAccept={handleConfirmDelete}
        onClose={() => setBeneficiaryToDelete(null)}
        onReject={() => setBeneficiaryToDelete(null)}
        acceptText="Delete"
        rejectText="Cancel"
        acceptButtonProps={{ color: "error" }}
        isLoading={isDeletingBeneficiary}
      />}
    </BoxLayout>
  );
};

const PaymentDetails = ({ massPayoutId = "" }: { massPayoutId?: string }) => {
  const { watch, setValue } = useFormContext();
  const addBeneficiaries = watch("addBeneficiaries");

  useEffect(() => {
    if (addBeneficiaries === "addManually") {
      setValue("paymentDetailsCanContinue", true);
    }
  }, [addBeneficiaries, setValue]);

  if (addBeneficiaries === "addManually") {
    return (
      <BoxLayout>
        <AddManually />
      </BoxLayout>
    );
  }

  return <PaymentDetailsUploadFile massPayoutId={massPayoutId} />;
};

export default PaymentDetails;
