"use client";

import {
  BoxLayout,
  CommonTextField,
  ContainerGridLayout,
  CustomLoadingButton,
  CustomTypography,
  ItemGridLayout,
  SingleSearchableSelectField,
  SwitchField,
} from "@root/components";
import type { FeeProfile } from "@root/services/app/fee-profiles";
import { useTransactionFees } from "./use-transaction-fees";

export type { PaymentMethodItem } from "./use-transaction-fees";

interface TransactionFeesTabProps {
  accountId?: string | null;
  currency?: "EUR" | "GBP" | null;
}

function TransactionFeesTab({ accountId, currency }: TransactionFeesTabProps) {
  const {
    feeProfile,
    setFeeProfile,
    feeProfileOptions,
    isPaymentMethodsLoading,
    transactionFeeCards,
    getCardFees,
    handleCardFeeChange,
    handleFeeProfileDropdownOpen,
    handleFeeProfileSearch,
    handleUpdateAccount,
    isFeeProfilesLoading,
    isUpdatingFee,
    isReadOnly,
  } = useTransactionFees({ accountId, currency });

  return (
    <BoxLayout
      customStyles={{
        backgroundColor: "white",
        borderRadius: "16px",
        p: 3,
        pt: 0,
      }}
    >
      <BoxLayout
        customStyles={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        <BoxLayout
          customStyles={{
            flex: 1,
            minWidth: { xs: "100%", md: "300px" },
            maxWidth: { xs: "100%", md: "300px" },
          }}
        >
          <SingleSearchableSelectField
            name="feeProfile"
            label="Fee Profile"
            options={feeProfileOptions}
            placeholder="Select Fee Profile"
            value={feeProfile}
            onChangeHandler={({ newValue }: any) => setFeeProfile(newValue)}
            getOptionLabel={(option: FeeProfile) =>
              option?.feeProfileName || ""
            }
            isOptionEqualToValue={(option: FeeProfile, value: FeeProfile) =>
              option?.id === value?.id
            }
            size="small"
            onOpen={handleFeeProfileDropdownOpen}
            onInputChange={(event, value) => {
              if (value) {
                handleFeeProfileSearch(value);
              }
            }}
            loading={isFeeProfilesLoading}
          />
        </BoxLayout>
        <CustomLoadingButton
          onClick={handleUpdateAccount}
          disabled={isUpdatingFee}
          loading={isUpdatingFee}
        >
          {isUpdatingFee ? "Updating..." : "Update Account"}
        </CustomLoadingButton>
      </BoxLayout>

      {!accountId ? (
        <CustomTypography
          variant="body2"
          color="text.secondary"
          customStyles={{ py: 2 }}
        >
          Account is required to load transaction fee options.
        </CustomTypography>
      ) : isPaymentMethodsLoading ? (
        <CustomTypography
          variant="body2"
          color="text.secondary"
          customStyles={{ py: 2 }}
        >
          Loading payment methods...
        </CustomTypography>
      ) : transactionFeeCards.length === 0 ? (
        <CustomTypography
          variant="body2"
          color="text.secondary"
          customStyles={{ py: 2 }}
        >
          No payment methods available for this account.
        </CustomTypography>
      ) : (
        <ContainerGridLayout spacing={2}>
          {transactionFeeCards.map((card) => (
            <ItemGridLayout key={card.id} xs={12} sm={6} md={4}>
              <BoxLayout
                customStyles={{
                  border: "1px solid",
                  borderColor: "grayscale.300",
                  borderRadius: "16px",
                  p: 1.5,
                  backgroundColor: "white",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <BoxLayout>
                  <CustomTypography
                    variant="textLgMedium"
                    color="grayscale.900"
                    customStyles={{ mb: 1 }}
                  >
                    {card.title}
                  </CustomTypography>
                  <BoxLayout
                    customStyles={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 1,
                    }}
                  >
                    <CustomTypography variant="textSm" color="text.secondary">
                      {card.description}
                    </CustomTypography>
                    <SwitchField
                      checked={card.checked}
                      onChange={(event) => card.onChange(event.target.checked)}
                      disabled={isReadOnly}
                    />
                  </BoxLayout>
                </BoxLayout>

                {card.checked && (
                  <BoxLayout
                    customStyles={{
                      mt: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <ContainerGridLayout spacing={2}>
                      <ItemGridLayout xs={12} md={6}>
                        <CustomTypography
                          variant="textSmMedium"
                          color="grayscale.900"
                        >
                          Incoming Funds
                        </CustomTypography>
                        <ContainerGridLayout
                          spacing={1}
                          customStyles={{ mt: 1 }}
                        >
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Base Fee"
                              value={getCardFees(card.id).incomingBaseFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "incomingBaseFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Percentage Fee"
                              value={getCardFees(card.id).incomingPercentageFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "incomingPercentageFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Minimum Fee"
                              value={getCardFees(card.id).incomingMinimumFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "incomingMinimumFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Maximum Fee"
                              value={getCardFees(card.id).incomingMaximumFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "incomingMaximumFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                        </ContainerGridLayout>
                      </ItemGridLayout>

                      <ItemGridLayout xs={12} md={6}>
                        <CustomTypography
                          variant="textSmMedium"
                          color="grayscale.900"
                        >
                          Outgoing Funds
                        </CustomTypography>
                        <ContainerGridLayout
                          spacing={1}
                          customStyles={{ mt: 1 }}
                        >
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Base Fee"
                              value={getCardFees(card.id).outgoingBaseFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "outgoingBaseFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Percentage Fee"
                              value={getCardFees(card.id).outgoingPercentageFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "outgoingPercentageFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Minimum Fee"
                              value={getCardFees(card.id).outgoingMinimumFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "outgoingMinimumFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                          <ItemGridLayout xs={12} md={6}>
                            <CommonTextField
                              label="Maximum Fee"
                              value={getCardFees(card.id).outgoingMaximumFee}
                              onChangeHandler={handleCardFeeChange(card.id)(
                                "outgoingMaximumFee",
                              )}
                              size="small"
                              type="number"
                              placeholder="EUR 0"
                              inputProps={{ inputMode: "numeric" }}
                              disabled={isReadOnly}
                            />
                          </ItemGridLayout>
                        </ContainerGridLayout>
                      </ItemGridLayout>
                    </ContainerGridLayout>
                  </BoxLayout>
                )}
              </BoxLayout>
            </ItemGridLayout>
          ))}
        </ContainerGridLayout>
      )}
    </BoxLayout>
  );
}

export default TransactionFeesTab;
