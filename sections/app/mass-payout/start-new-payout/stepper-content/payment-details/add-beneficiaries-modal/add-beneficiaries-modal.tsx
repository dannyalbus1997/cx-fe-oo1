"use client";
import React from "react";
import { Paper, type PaperProps } from "@mui/material";
import {
  MultipleSearchableSelectField,
  SingleCheckboxField,
  CustomTypography,
  CommonTextField,
  CommonDivider,
  CustomModal,
  StackLayout,
  DeleteIcon,
  BoxLayout,
  Button,
} from "@root/components";
import { addBeneficiariesModalStyles } from "./add-beneficiaries-modal.styles";
import { useAddBeneficiariesModal } from "./use-add-beneficiaries-modal";
import type { AddBeneficiariesModalProps } from "./add-beneficiaries-modal.interface";
import type { BeneficiaryOption } from "./add-beneficiaries-modal.interface";
import CustomIconButton from "@root/components/buttons/IconButton";
export type { BeneficiaryOption } from "./add-beneficiaries-modal.interface";

function maskAccountNumber(value: string): string {
  if (!value?.trim()) return "";
  return "*****" + value.slice(-4);
}

const AddBeneficiariesModal: React.FC<AddBeneficiariesModalProps> = ({
  open,
  onClose,
  onAdd,
  beneficiaryOptions = [],
  massPayoutId,
}) => {
  const styles = addBeneficiariesModalStyles;
  const {
    displayedBeneficiaries,
    selectedBeneficiaries,
    handleSelectionChange,
    addedBeneficiaries,
    handleAddFromPaper,
    handleAmountChange,
    handleDelete,
    handleClose,
    handleAdd,
    subtotal,
    amounts,
    total,
    fees,
    beneficiaryOptions: options,
  } = useAddBeneficiariesModal({ open, onClose, onAdd, beneficiaryOptions, massPayoutId });

  const PaperWithFooter = React.useCallback(
    (slotProps: PaperProps) => {
      const { children: slotChildren, ...paperProps } = slotProps;
      return (
        <Paper {...paperProps}>
          {slotChildren}
          <BoxLayout customStyles={styles?.paperFooter}>
            <Button
              variant="contained"
              color="primary"
              onClick={(e) => {
                e?.stopPropagation?.();
                handleAddFromPaper();
              }}
              disabled={selectedBeneficiaries?.length === 0}
              sx={styles?.addButton}
            >
              Add
            </Button>
          </BoxLayout>
        </Paper>
      );
    },
    [styles, handleAddFromPaper, selectedBeneficiaries?.length]
  );

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Add Beneficiary"
      maxWidth="sm"
      hideAcceptBtn={false}
      hideCancelBtn={false}
      acceptText="Add Beneficiarys"
      rejectText="Cancel"
      onAccept={handleAdd}
      onReject={handleClose}
      acceptButtonDisabled={
        (addedBeneficiaries?.length ?? 0) === 0 && (selectedBeneficiaries?.length ?? 0) === 0
      }
      acceptButtonProps={{ color: "primary" }}
    >
      <BoxLayout customStyles={styles?.contentWrapper}>
        <MultipleSearchableSelectField
          key={`add-beneficiaries-${open}`}
          name="beneficiaries-select"
          label="Select Beneficiary(s)"
          required={false}
          options={options ?? []}
          getOptionLabel={(option: BeneficiaryOption) => option?.name ?? ""}
          isOptionEqualToValue={(option: BeneficiaryOption, value: BeneficiaryOption) =>
            option?.id === value?.id
          }
          placeholder={
            (selectedBeneficiaries?.length ?? 0) > 0
              ? `${selectedBeneficiaries?.length} Beneficiary(s) selected`
              : "Select Beneficiary(s)"
          }
          noOptionsText="No beneficiaries found"
          onChangeHandler={({ newValue }: { newValue: BeneficiaryOption[] }) => {
            handleSelectionChange(newValue ?? null);
          }}
          renderOption={(props, option: BeneficiaryOption, { selected }) => {
            // Omit key from props so we can set a unique key (option.id); MUI may pass a non-unique key from getOptionLabel
            // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
            const { key: _omit, ...rest } = props as React.HTMLAttributes<HTMLLIElement> & { key?: React.Key };
            return (
              <li
                {...rest}
                key={option?.id}
                style={styles?.optionRow as React.CSSProperties}
              >
                <SingleCheckboxField
                  name={option?.id}
                  value={selected}
                  sx={styles?.checkbox}
                />
                <BoxLayout customStyles={styles?.optionContent}>
                  <CustomTypography
                    variant="textMdMedium"
                    color="grayscale.800"
                    customStyles={styles?.optionName}
                  >
                    {option?.name}
                  </CustomTypography>
                  <CustomTypography
                    variant="textSm"
                    color="grayscale.600"
                    customStyles={styles?.optionSubtext}
                  >
                    {maskAccountNumber(option?.accountNumber ?? "")} - {option?.country}
                  </CustomTypography>
                </BoxLayout>
                <CustomTypography
                  variant="textSm"
                  color="grayscale.700"
                  customStyles={styles?.optionBank}
                >
                  {option?.bankName}
                </CustomTypography>
              </li>
            );
          }}
          slotProps={{ listbox: { sx: styles?.listbox } }}
          slots={{ paper: PaperWithFooter }}
        />
      </BoxLayout>
      {((selectedBeneficiaries?.length ?? 0) > 0 || (addedBeneficiaries?.length ?? 0) > 0) && (
        <BoxLayout customStyles={styles?.card}>
          <StackLayout direction="row" justifyContent="space-between" alignItems="center" customStyles={styles?.cardHeader}>
            <StackLayout direction="row" gap={1}>
              <CustomTypography variant="textLgMedium" color="grayscale.800">
                Added Beneficiaries in Batch
              </CustomTypography>
              <CustomTypography variant="textLgMedium" color="grayscale.800">
                {` (${selectedBeneficiaries?.length})`}
              </CustomTypography>
            </StackLayout>
            <BoxLayout>
              <CustomTypography variant="textLgMedium" color="grayscale.800">
                {`£${total?.toFixed(2)}`}
              </CustomTypography>
            </BoxLayout>
          </StackLayout>


          <BoxLayout customStyles={styles?.scrollArea}>
            {displayedBeneficiaries?.length > 0 ? (
              <>
                {displayedBeneficiaries.map((beneficiary: BeneficiaryOption) => (
                  <BoxLayout
                    key={beneficiary?.id}
                    customStyles={styles?.beneficiaryRow}
                  >
                    <StackLayout direction="column">
                      <CustomTypography
                        variant="textMdMedium"
                        color="grayscale.800"
                        customStyles={{ fontWeight: 600, mb: 0.5 }}
                      >
                        {beneficiary?.name}
                      </CustomTypography>
                      <CustomTypography variant="textSm" color="grayscale.600" customStyles={{ fontSize: "14px" }}>
                        {maskAccountNumber(beneficiary?.accountNumber ?? "")}
                      </CustomTypography>
                    </StackLayout>
                    <StackLayout direction="row" spacing={1}>
                      <CommonTextField
                        placeholder="Enter Amount"
                        type="number"
                        value={amounts?.[beneficiary?.id] ?? ""}
                        onChangeHandler={(val) =>
                          handleAmountChange(beneficiary?.id, String(val ?? ""))
                        }
                        fullWidth={false}
                        size="small"
                      />
                      <CustomIconButton
                        sx={{
                          padding: "12px",
                          border: "1px solid",
                          borderColor: "grayscale.300",
                          borderRadius: "10px",
                        }}
                        onClick={() => handleDelete(beneficiary?.id)}
                        icon={<DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />}
                        size="small"
                      />
                    </StackLayout>
                  </BoxLayout>
                ))}
                {Object.keys(amounts ?? {}).length > 0 && (
                  <BoxLayout customStyles={styles?.summaryBox}>
                    <BoxLayout customStyles={styles?.summaryRow}>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        SubTotal
                      </CustomTypography>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        £{subtotal?.toFixed(2)}
                      </CustomTypography>
                    </BoxLayout>
                    <BoxLayout customStyles={styles?.summaryRow}>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        Fees
                      </CustomTypography>
                      <CustomTypography variant="textSm" color="grayscale.500">
                        £{fees?.toFixed(2)}
                      </CustomTypography>
                    </BoxLayout>
                    <CommonDivider customStyles={styles?.divider} />
                    <BoxLayout customStyles={styles?.summaryRowLast}>
                      <CustomTypography variant="textSmMedium" color="grayscale.700">
                        Sub Total
                      </CustomTypography>
                      <CustomTypography variant="textSmMedium" color="grayscale.700">
                        £{total?.toFixed(2)}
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
      )}
    </CustomModal>
  );
};

export default AddBeneficiariesModal;
