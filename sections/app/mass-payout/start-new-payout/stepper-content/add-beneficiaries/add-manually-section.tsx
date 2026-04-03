"use client";
import { Checkbox } from "@mui/material";
import {
  CustomTypography,
  CommonDivider,
  CommonSearch,
  StackLayout,
  BoxLayout,
  Button,
} from "@root/components";
import useAddManuallySection from "./use-add-manually-section";

const AddManuallySection = () => {
  const {
    styles,
    handleSearch,
    beneficiariesList,
    handleCheckboxChange,
    selectedBeneficiaries,
    handleAddNewBeneficiary,
  } = useAddManuallySection();

  return (
    <>
      <BoxLayout customStyles={styles?.topCard}>
        <BoxLayout customStyles={styles?.topCardInner}>
          <StackLayout direction="column" spacing={1}>
            <CustomTypography variant="textLgMedium" color="grayscale.800">
              Add New Beneficiary
            </CustomTypography>
            <CustomTypography variant="textSm" color="grayscale.400">
              Add New Beneficiary For SWIFT transfer.
            </CustomTypography>
          </StackLayout>
          <Button variant="contained" onClick={handleAddNewBeneficiary}>
            Add New Beneficiary
          </Button>
        </BoxLayout>
      </BoxLayout>
      <BoxLayout customStyles={styles?.savedBeneficiariesCard}>
        <StackLayout direction="row" spacing={1} justifyContent="space-between" alignItems="center" customStyles={{
          p: 2,
        }}>
          <CustomTypography variant="textLgMedium" color="grayscale.800">
            Select Saved Beneficiaries
          </CustomTypography>
          <CommonSearch placeholder="Search..." backgroundColor="white" setSearchBy={handleSearch} />
        </StackLayout>

        <BoxLayout customStyles={styles?.listContainer}>
          {beneficiariesList?.length > 0 ? (
            beneficiariesList?.map((beneficiary: any, index: number) => (
              <BoxLayout key={beneficiary.id}>
                <BoxLayout
                  customStyles={styles?.beneficiaryRow}
                  onClick={() =>
                    handleCheckboxChange(
                      beneficiary?.id,
                      !selectedBeneficiaries?.includes(beneficiary?.id)
                    )
                  }
                >
                  <Checkbox
                    checked={selectedBeneficiaries?.includes(beneficiary?.id)}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleCheckboxChange(beneficiary?.id, e.target?.checked);
                    }}
                    sx={styles?.checkbox}
                  />
                  <BoxLayout customStyles={styles?.beneficiaryRowContent}>
                    <CustomTypography
                      variant="textMdMedium"
                      color="grayscale.800"
                      customStyles={styles?.beneficiaryName}
                    >
                      {beneficiary?.name}
                    </CustomTypography>
                    <CustomTypography
                      variant="textSm"
                      color="grayscale.600"
                      customStyles={styles?.beneficiarySubtext}
                    >
                      {beneficiary?.accountNumber} - {beneficiary?.location}
                    </CustomTypography>
                  </BoxLayout>
                  <CustomTypography
                    variant="textSm"
                    color="grayscale.700"
                    customStyles={styles?.beneficiaryBankName}
                  >
                    {beneficiary?.bankName}
                  </CustomTypography>
                </BoxLayout>
                {index < beneficiariesList?.length - 1 && (
                  <CommonDivider customStyles={styles?.divider} />
                )}
              </BoxLayout>
            ))
          ) : (
            <BoxLayout customStyles={styles?.emptyState}>
              <CustomTypography variant="textSm" color="grayscale.500">
                No beneficiaries found
              </CustomTypography>
            </BoxLayout>
          )}
        </BoxLayout>
      </BoxLayout>
    </>
  );
};

export default AddManuallySection;
