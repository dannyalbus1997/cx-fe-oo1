"use client";
import Image from "next/image";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import {
  BoxLayout,
  CustomTypography,
  StackLayout,
} from "@root/components";
import { receiverAccountStyles } from './ReceiverAccountDropdown.styles';
import useReceiverAccountsDropdown from './useReceiverAccountsDropdown';

export const SingleSelectRecieversAccountDropdown = (props: any) => {
  const {
    name = 'recieverAccountId',
    label = 'Recievers Account',
    placeholder = 'Select reciever Account',
    size = 'small',
    externalParams = {},
    required = false,
    disabled = false,
  } = props;

  const { apiQueryGetReceiverAccount, getFlagImage, getCurrencySymbol } = useReceiverAccountsDropdown();

  return (
    <SearchableSelectAsync
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetReceiverAccount}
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
            customStyles={receiverAccountStyles?.selectOptionContainer}
          >
            <StackLayout
              direction="row"
              spacing={1.5}
              alignItems="center"
              customStyles={receiverAccountStyles?.flexOne}
            >
              <Image
                src={getFlagImage(option?.currencyCode)}
                alt={option?.currencyCode || ""}
                width={32}
                height={32}
                style={receiverAccountStyles?.imageStyle}
              />
              <BoxLayout
                customStyles={receiverAccountStyles?.accountInfoContainer}
              >
                <CustomTypography
                  variant="textSmMedium"
                  color="grayscale.800"
                  customStyles={receiverAccountStyles?.marginBottomSmall}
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
              customStyles={receiverAccountStyles?.accountBalanceContainer}
            >
              <CustomTypography
                variant="textSmMedium"
                color="grayscale.800"
                sx={receiverAccountStyles?.marginBottomSmall}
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

export default SingleSelectRecieversAccountDropdown;
