"use client";

import React from "react";
import {
  DeleteIcon,
  CommonDivider,
  BoxLayout,
  Button,
  CustomTypography,
  IconButton,
  CommonTextField,
  CommonSearch,
} from "@root/components";
import StepperHeader from "../../stepper-header";
import { addManuallyStyles } from "./add-manually.styles";
import { useAddManually } from "./use-add-manually";
import type { Beneficiary } from "./add-manually.interface";

const AddManually = () => {
  const styles = addManuallyStyles;
  const {
    handleSearch,
    amounts,
    filteredBeneficiaries,
    handleAmountChange,
    handleDelete,
    subtotal,
    fees,
    total,
  } = useAddManually();

  return (
    <BoxLayout>
      <StepperHeader
        title="Add Beneficiaries Manually"
        subTitle="Enter SWIFT Transfer Beneficiaries details for your GBP (£) payout batch"
      />
      <BoxLayout customStyles={styles?.wrapper}>
        <BoxLayout customStyles={styles?.addNewCard}>
          <BoxLayout customStyles={styles?.addNewCardInner}>
            <BoxLayout customStyles={styles?.titleWrap}>
              <CustomTypography variant="textLgMedium" color="grayscale.800">
                Add New Beneficiary
              </CustomTypography>
              <CustomTypography variant="textSm" color="grayscale.400">
                Add New Beneficiary For SWIFT transfer.
              </CustomTypography>
            </BoxLayout>

            <Button
              variant="contained"
              onClick={() => {}}
              sx={styles?.addButton}
            >
              Add New Beneficiary
            </Button>
          </BoxLayout>
        </BoxLayout>

        <BoxLayout customStyles={styles?.savedCard}>
          <BoxLayout customStyles={styles?.savedCardHeader}>
            <BoxLayout customStyles={{ display: "flex", flexDirection: "column" }}>
              <CustomTypography variant="textLgMedium" color="grayscale.800">
                Select Saved Beneficiaries
              </CustomTypography>
            </BoxLayout>
            <CommonSearch placeholder="Search..." backgroundColor="white" setSearchBy={handleSearch} />
          </BoxLayout>

          <BoxLayout customStyles={styles?.scrollArea}>
            {filteredBeneficiaries?.length > 0 ? (
              <>
                {filteredBeneficiaries?.map((beneficiary: Beneficiary) => (
                  <React.Fragment key={beneficiary.id}>
                    <BoxLayout customStyles={styles?.beneficiaryRow}>
                      <BoxLayout customStyles={styles?.beneficiaryInfo}>
                        <CustomTypography
                          variant="textMdMedium"
                          color="grayscale.800"
                          customStyles={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {beneficiary.name}
                        </CustomTypography>
                        <CustomTypography
                          variant="textSm"
                          color="grayscale.600"
                          customStyles={{ fontSize: "14px" }}
                        >
                          {beneficiary.accountNumber}
                        </CustomTypography>
                      </BoxLayout>

                      <BoxLayout customStyles={styles?.beneficiaryActions}>
                        <CommonTextField
                          placeholder="Enter Amount"
                          type="number"
                          value={amounts[beneficiary.id] ?? ""}
                          onChangeHandler={(value) =>
                            handleAmountChange(beneficiary.id, String(value ?? ""))
                          }
                          size="small"
                          fullWidth={false}
                        />
                        <IconButton
                          icon={
                            <DeleteIcon
                              width="20px"
                              height="20px"
                              iconColor="grayscale.500"
                            />
                          }
                          size="small"
                          onClick={() => handleDelete(beneficiary.id)}
                          sx={styles?.deleteIconBtn}
                        />
                      </BoxLayout>
                    </BoxLayout>
                  </React.Fragment>
                ))}
                {Object.keys(amounts).length > 0 && (
                  <BoxLayout customStyles={styles?.summaryBox}>
                    <BoxLayout customStyles={styles?.summaryRow}>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        SubTotal
                      </CustomTypography>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        £{subtotal.toFixed(2)}
                      </CustomTypography>
                    </BoxLayout>

                    <BoxLayout customStyles={styles?.summaryRow}>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        Fees
                      </CustomTypography>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        £{fees.toFixed(2)}
                      </CustomTypography>
                    </BoxLayout>

                    <CommonDivider customStyles={styles?.divider} />

                    <BoxLayout customStyles={styles?.summaryRowLast}>
                      <CustomTypography variant="textSmMedium" color="grayscale.700">
                        Total
                      </CustomTypography>
                      <CustomTypography variant="textSmMedium" color="grayscale.700">
                        £{total.toFixed(2)}
                      </CustomTypography>
                    </BoxLayout>
                  </BoxLayout>
                )}
              </>
            ) : (
              <BoxLayout customStyles={styles?.emptyState}>
                <CustomTypography variant="textSm" color="grayscale.500">
                  No beneficiaries found
                </CustomTypography>
              </BoxLayout>
            )}
          </BoxLayout>
        </BoxLayout>
      </BoxLayout>
    </BoxLayout>
  );
};

export default AddManually;
