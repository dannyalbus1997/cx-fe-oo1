"use client";

import {
  BoxLayout,
  ChildrenCard,
  CommonSearch,
  ContainerGridLayout,
  CustomTable,
  EmptyStateCard,
  ItemGridLayout,
  PlusIcon,
} from "@root/components";
import { AgreementViewModal } from "./action-view";
import { AGREEMENTS_TABLE_COLUMNS } from "./agreements-offer-letter.data";
import { useAgreementsOfferLetter } from "./use-agreements-offer-letter";

export default function AgreementsOfferLetterTab() {
  const {
    setSearchQuery,
    tableData,
    handleEdit,
    handleView,
    viewModalOpen,
    closeViewModal,
    selectedAgreement,
    handleSubmitAgreement,
    modalMode,
    username,
    address,
  } = useAgreementsOfferLetter();

  return (
    <>
      <ChildrenCard
        title="Agreements & Offer Letter"
        subtitle="Manage your agreements and offer Letters"
      >
        <BoxLayout>
          {tableData.length > 0 ? (
            <ContainerGridLayout spacing={2} customStyles={{ mb: 3 }}>
              <ItemGridLayout xs={12} sm={12} lg={3}>
                <CommonSearch
                  startAdornment
                  startIconPosition="start"
                  label="Search..."
                  setSearchBy={setSearchQuery}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "40px",
                    },
                  }}
                  size="small"
                />
              </ItemGridLayout>
              <ItemGridLayout xs={12}>
                <CustomTable
                  columns={AGREEMENTS_TABLE_COLUMNS(handleEdit, handleView)}
                  data={tableData}
                  isError={false}
                  isSuccess
                />
              </ItemGridLayout>
            </ContainerGridLayout>
          ) : (
            <EmptyStateCard
              icon={
                <PlusIcon height="40px" width="40px" iconColor="black" />
              }
              title="No agreements yet"
              subtitle="When you have agreements or offer letters, they will appear here."
            />
          )}
        </BoxLayout>
      </ChildrenCard>

      <AgreementViewModal
        open={viewModalOpen}
        onClose={closeViewModal}
        onSubmit={handleSubmitAgreement}
        agreement={selectedAgreement}
        agreementDate={selectedAgreement?.createdAt}
        mode={modalMode}
        signatureInfo={selectedAgreement?.signatureInfo}
        id={selectedAgreement?.id ?? ""}
        username={username}
        address={address}
      />
    </>
  );
}
