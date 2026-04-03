"use client";

import React from "react";
import {
  BoxLayout,
  CommonDivider,
  ItemGridLayout,
  CustomTypography,
  ContainerGridLayout,
} from "@root/components";
import { useAccountInformation } from "./use-account-information";
import type { AccountInformationProps } from "./account-information.interface";
import { FormProvider, RHFTextField, CountrySelect } from "@root/components/rhf";

const AccountInformation: React.FC<AccountInformationProps> = ({ companyInfo }) => {
  const { accountInfoMethods } = useAccountInformation(companyInfo);

  return (
    <FormProvider methods={accountInfoMethods}>
      <BoxLayout>
        <CommonDivider
          customStyles={{
            mb: 2.5,
            height: "2px",
            borderWidth: "1px",
            borderColor: "primary.50",
          }}
        />
        <ContainerGridLayout spacing={2} customStyles={{ mb: 4 }}>
          <ItemGridLayout xs={12}>
            <BoxLayout
              customStyles={{
                backgroundColor: "grayscale.100",
                px: 2,
                py: 1.5,
                borderRadius: "8px",
              }}
            >
              <CustomTypography
                variant="textMd"
                customStyles={{ fontWeight: 600, color: "text.primary" }}
              >
                Primary Information
              </CustomTypography>
            </BoxLayout>
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={6}>
            <RHFTextField
              name="email"
              label="Email"
              placeholder="Enter your email"
              size="small"
              required
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={6}>
            <RHFTextField
              label="Phone Number"
              name="phoneNumber"
              placeholder="Enter Phone Number"
              size="small"
              required
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <BoxLayout
              customStyles={{
                backgroundColor: "grayscale.100",
                px: 2,
                py: 1.5,
                borderRadius: "8px",
              }}
            >
              <CustomTypography
                variant="textMd"
                customStyles={{ fontWeight: 600, color: "text.primary" }}
              >
                Personal Information
              </CustomTypography>
            </BoxLayout>
          </ItemGridLayout>

          <ItemGridLayout xs={12} sm={6}>
            <RHFTextField
              name="firstName"
              label="First Name"
              placeholder="Enter your first name"
              size="small"
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={6}>
            <RHFTextField
              name="lastName"
              label="Last Name"
              placeholder="Enter your last name"
              size="small"
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12}>
            <RHFTextField
              name="address"
              label="Address"
              placeholder="Enter your address"
              size="small"
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={6}>
            <RHFTextField
              name="zipCode"
              label="Pos/ Zip Code"
              placeholder="Enter zip code"
              size="small"
              disabled
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} sm={6}>
            <CountrySelect name="country" required={false} disabled />
          </ItemGridLayout>
        </ContainerGridLayout>
      </BoxLayout>
    </FormProvider>
  );
};

export default AccountInformation;
