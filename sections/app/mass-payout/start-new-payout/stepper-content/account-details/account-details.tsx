"use client";
import {
  Radio,
  RadioGroup,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import { RHFTextField, SearchableSelect, BoxLayout, CustomTypography, StackLayout, CommonSearch, CustomSkeleton } from "@root/components";
import { transferMethodOptionsByCurrency } from "./account-details.data";
import { accountDetailsStyles } from "./account-details.styles";
import { useAccountDetails } from "./use-account-details";

export function Step1() {
  const {
    currencyCardOptions,
    isLoadingAccounts,
    filteredAccounts,
    accountCurrency,
    sourceAccount,
    handleSearch,
    setValue,
  } = useAccountDetails();

  const transferMethodOptions =
    transferMethodOptionsByCurrency?.[accountCurrency as "EUR" | "GBP"] || [];

  return (
    <BoxLayout customStyles={accountDetailsStyles?.container}>
      <BoxLayout customStyles={accountDetailsStyles?.titleSection}>
        <CustomTypography variant="textLgBold" color="grayscale.800">
          Select Account Currency
        </CustomTypography>

        <CustomTypography variant="textSm" color="grayscale.700">
          Choose the currency account you want to use for this payout batch
        </CustomTypography>
      </BoxLayout>

      <RHFTextField
        placeholder="Enter payout title"
        label="Payout Title"
        name="payoutTitle"
        size="small"
        fullWidth
        required
      />

      <StackLayout direction={{ xs: "column", md: "row" }} justifyContent={"space-between"} spacing={2} flexWrap="nowrap">
        {isLoadingAccounts
          ? <CustomSkeleton width={300} height={100} />
          : currencyCardOptions?.map((card) => {
            const isSelected = accountCurrency === card?.value;
            return (
              <BoxLayout
                key={card?.value}
                onClick={() => setValue("accountCurrency", card?.value)}
                customStyles={accountDetailsStyles?.currencyCard?.(isSelected)}
              >
                <StackLayout direction={"row"} spacing={2} alignItems={"center"} justifyContent={"space-between"} flexWrap="nowrap">
                  <BoxLayout customStyles={accountDetailsStyles?.flagIconContainer}>
                    <Image
                      src={card?.imageSrc}
                      alt={card?.imageAlt}
                      width={32}
                      height={32}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  </BoxLayout>

                  {isSelected && (
                    <BoxLayout customStyles={accountDetailsStyles?.checkmarkContainer}>
                      <CheckIcon sx={accountDetailsStyles?.checkIcon} />
                    </BoxLayout>
                  )}
                </StackLayout>

                <StackLayout direction={"row"} spacing={2} alignItems={"center"} justifyContent={"space-between"} flexWrap="nowrap">
                  <CustomTypography variant="textMdBold" color="grayscale.900">
                    {card?.label}
                  </CustomTypography>
                  <CustomTypography variant="textMdBold" color="grayscale.900">
                    {card?.balance}
                  </CustomTypography>
                </StackLayout>
              </BoxLayout>
            );
          })}
      </StackLayout>

      {accountCurrency && (
        <>
          <BoxLayout customStyles={accountDetailsStyles?.sourceAccountContainer}>
            <StackLayout
              direction={{ xs: "row", xxs: "column" }}
              spacing={2}
              alignItems={"center"}
              justifyContent={"space-between"}
              customStyles={accountDetailsStyles?.sourceAccountStack}
            >
              <CustomTypography variant="textLgMedium">
                Select Source Account
                <CustomTypography component="span" variant="textSm" color="error.500">*</CustomTypography>
              </CustomTypography>

              <CommonSearch placeholder="Search..." backgroundColor="white" setSearchBy={handleSearch} />
            </StackLayout>

            <RadioGroup
              value={sourceAccount}
              onChange={(e) => setValue("sourceAccount", e.target.value)}
              sx={accountDetailsStyles?.radioGroup}
            >
              {isLoadingAccounts
                ? <CustomSkeleton
                  width="100%"
                  height={35}
                  customStyles={{ mb: 1 }}
                />
                : filteredAccounts?.map((account, index) => (
                  <BoxLayout
                    key={account?.value}
                    customStyles={accountDetailsStyles?.accountItem?.(index === filteredAccounts?.length - 1)}
                  >
                    <BoxLayout>
                      <CustomTypography variant="textMdMedium" color="grayscale.800">
                        {account?.label}
                      </CustomTypography>
                      <CustomTypography>{account?.accountNumber}</CustomTypography>
                    </BoxLayout>

                    <BoxLayout customStyles={accountDetailsStyles?.accountRightSection}>
                      <BoxLayout customStyles={accountDetailsStyles?.balanceContainer}>
                        <CustomTypography variant="textSm" color="grayscale.500">
                          Available Balance
                        </CustomTypography>
                        <CustomTypography variant="textLgMedium" color="grayscale.800" customStyles={accountDetailsStyles?.balanceLabel}>
                          {account?.balance}
                        </CustomTypography>
                      </BoxLayout>
                      <Radio
                        value={account?.value}
                        sx={accountDetailsStyles?.radio}
                        icon={<BoxLayout customStyles={accountDetailsStyles?.radioIcon} />}
                        checkedIcon={<BoxLayout customStyles={accountDetailsStyles?.radioCheckedIcon} />}
                      />
                    </BoxLayout>
                  </BoxLayout>
                ))}
            </RadioGroup>
          </BoxLayout>
          <SearchableSelect
            name="transferMethod"
            label="Transfer Method"
            placeholder="Select payment type"
            options={transferMethodOptions}
            required
            size="small"
            getOptionLabel={(option) => option?.label}
            isOptionEqualToValue={(option, value) => {
              if (typeof value === "string") {
                return option?._id === value;
              }
              return option?._id === value?._id;
            }}
            onChangeHandler={(e, newValue, onChange) => {
              onChange(newValue ? newValue._id : "");
            }}
          />
        </>
      )}
    </BoxLayout>
  );
}
