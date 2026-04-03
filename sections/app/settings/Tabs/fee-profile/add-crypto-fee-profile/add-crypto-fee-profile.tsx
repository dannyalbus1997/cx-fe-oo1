"use client";

import {
  ActionsLoadingButtons,
  ArrowDownIcon,
  BoxLayout,
  ContainerGridLayout,
  CustomAccordion,
  CustomTypography,
  FormProvider,
  ItemGridLayout,
  RHFTextField,
  StackLayout,
} from "@root/components";
import { CommonFeeCard } from "@root/components/cards/common-fee-card";
import { Erc1Icon, Trc1Icon } from "@root/images";
import { Box } from "@mui/material";
import Image from "next/image";
import { useAddCryptoFeeProfile } from "./use-add-crypto-fee-profile";
import { addCryptoFeeProfileStyles } from "./add-crypto-fee-profile.styles";
import { CRYPTO_TOKENS } from "./add-crypto-fee-profile.data";

const FEE_FIELDS = [
  { label: "Base Fee", name: "baseFee" },
  { label: "Percentage Fee", name: "percentage" },
  { label: "Minimum Fee", name: "minimumFee" },
  { label: "Maximum Fee", name: "maximumFee" },
];

export default function AddCryptoFeeProfile() {
  const {
    methods,
    onSubmit,
    handleSubmit,
    handleCancel,
    handleFeeChange,
    feeValues,
  } = useAddCryptoFeeProfile();

  const getFieldValue = (tokenId: string, fieldName: string) =>
    feeValues[tokenId]?.[fieldName] ?? 0;

  return (
    <BoxLayout
      customStyles={addCryptoFeeProfileStyles?.boxLayout}
      borderRadius={2}
    >
      <ContainerGridLayout
        spacing={0}
        customStyles={addCryptoFeeProfileStyles?.gridContainer}
      >
        <ItemGridLayout xs={12} md={4}>
          <StackLayout direction="column" spacing={1}>
            <CustomTypography
              variant="textLgMedium"
              sx={addCryptoFeeProfileStyles?.titleTypography}
            >
              Add New Crypto Fee Profile
            </CustomTypography>
            <CustomTypography
              variant="textXs"
              sx={addCryptoFeeProfileStyles?.descriptionTypography}
            >
              Customize and manage fee configurations for cryptocurrency
              transactions.
            </CustomTypography>
          </StackLayout>
        </ItemGridLayout>
        <ItemGridLayout xs={12} md={8}>
          <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
            <ContainerGridLayout spacing={2}>
              <ItemGridLayout xs={12}>
                <RHFTextField
                  name="feeProfileName"
                  label="Profile Name"
                  required
                  placeholder="Enter Profile Name"
                  size="small"
                />
              </ItemGridLayout>
              <ItemGridLayout xs={12}>
                <RHFTextField
                  name="description"
                  label="Description"
                  required
                  placeholder="Enter description"
                  multiline
                  rows={4}
                />
              </ItemGridLayout>
              <ContainerGridLayout spacing={1}>
                {CRYPTO_TOKENS.map((token) => {
                  const TokenIcon =
                    token.network === "ERC20" ? (
                      <Image
                        src={Erc1Icon}
                        alt="ERC20"
                        width={32}
                        height={32}
                      />
                    ) : (
                      <Image
                        src={Trc1Icon}
                        alt="TRC20"
                        width={32}
                        height={32}
                      />
                    );
                  return (
                    <ItemGridLayout xs={12} key={token.id}>
                      <CustomAccordion
                        title={
                          <Box
                            sx={addCryptoFeeProfileStyles?.tokenTitleBox}
                            component="span"
                          >
                            {TokenIcon}
                            <span>{token.label}</span>
                          </Box>
                        }
                        sxParentAccordion={
                          addCryptoFeeProfileStyles?.parentAccordion
                        }
                        titleVariant="textLgBold"
                        accordionIcon={
                          <ArrowDownIcon
                            width="20px"
                            height="20px"
                            fill="grayscale.500"
                          />
                        }
                      >
                        <CommonFeeCard
                          title=""
                          fields={FEE_FIELDS.map((f) => ({
                            ...f,
                            value: getFieldValue(token.id, f.name),
                          }))}
                          onChange={(name, value) =>
                            handleFeeChange(token.id, name, value)
                          }
                        />
                      </CustomAccordion>
                    </ItemGridLayout>
                  );
                })}
              </ContainerGridLayout>
            </ContainerGridLayout>
            <StackLayout
              direction="row"
              spacing={2}
              justifyContent="flex-end"
              mt={3}
            >
              <ActionsLoadingButtons
                handleCancelButton={handleCancel}
                cancelButtonText="Cancel"
                submitButtonText="Create"
                justifyContent="flex-end"
              />
            </StackLayout>
          </FormProvider>
        </ItemGridLayout>
      </ContainerGridLayout>
    </BoxLayout>
  );
}
