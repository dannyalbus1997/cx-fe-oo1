"use client";
import Image from "next/image";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import {
  BoxLayout,
  CustomTypography,
  StackLayout,
} from "@root/components";
import { senderAccountStyles } from './SenderAccountDropdown.styles';
import useSenderAccountsDropdown from './useSenderAccountsDropdown';

export const SingleSelectSendersAccountDropdown = (props: any) => {
  const {
    name = 'sendersAccountId',
    label = 'Senders Account',
    placeholder = 'Select Sender Account',
    size = 'small',
    externalParams = {},
    required = false,
    disabled = false,
  } = props;

  const { apiQueryGetSendersAccount, getFlagImage, getCurrencySymbol } = useSenderAccountsDropdown();

  return (
    <SearchableSelectAsync
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetSendersAccount}
      size={size}
      required={required}
      disabled={disabled}
      externalParams={{
        limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
        ...externalParams,
      }}
      getOptionLabel={(option: any) => option?.internalAccountId || option?.friendlyName || ""}
      isOptionEqualToValue={(option: any, value: any) =>
        option?.id === value?.id
      }
      renderOption={((props: any, option: any) => {
        const { key, ...restProps } = props;
        return (
          <BoxLayout
            component="li"
            key={key || option?.id}
            {...restProps}
            customStyles={senderAccountStyles?.selectOptionContainer}
          >
            <StackLayout
              direction="row"
              spacing={1.5}
              alignItems="center"
              customStyles={senderAccountStyles?.flexOne}
            >
              <Image
                src={getFlagImage(option?.currencyCode)}
                alt={option?.currencyCode || ""}
                width={32}
                height={32}
                style={senderAccountStyles?.imageStyle}
              />
              <BoxLayout
                customStyles={senderAccountStyles?.accountInfoContainer}
              >
                <CustomTypography
                  variant="textSmMedium"
                  color="grayscale.800"
                  customStyles={senderAccountStyles?.marginBottomSmall}
                >
                  {option?.internalAccountId || ""}
                </CustomTypography>
                <CustomTypography
                  variant="textXs"
                  color="grayscale.500"
                >
                  {option?.bic || "---"}
                </CustomTypography>
              </BoxLayout>
            </StackLayout>
            <BoxLayout
              customStyles={senderAccountStyles?.accountBalanceContainer}
            >
              <CustomTypography
                variant="textSmMedium"
                color="grayscale.800"
                sx={senderAccountStyles?.marginBottomSmall}
              >
                {getCurrencySymbol(option?.currencyCode)}{option?.availableBalance || "0.00"}
              </CustomTypography>
              <CustomTypography
                variant="textXs"
                color="grayscale.500"
              >
                Available Balance
              </CustomTypography>
            </BoxLayout>
          </BoxLayout>
        );
      }) as any}
    />
  );
};

export default SingleSelectSendersAccountDropdown;
