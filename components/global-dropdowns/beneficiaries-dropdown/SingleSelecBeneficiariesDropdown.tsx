"use client";
import Image from "next/image";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import {
  BoxLayout,
  CustomTypography,
  StackLayout,
} from "@root/components";
import { beneficiaryAccountStyles } from './BeneficiaryAccountDropdown.styles';
import useBeneficiariesDropdown from './useBeneficiariesDropdown';

export const SingleSelectBeneficiariesDropdown = (props: any) => {
  const {
    name = 'beneficiariesId',
    label = 'Beneficiaries',
    placeholder = 'Select Beneficiaries',
    size = 'small',
    externalParams = {},
    required = false,
    disabled = false,
  } = props;

  const { apiQueryGetBeneficiaries, getFlagImage, getCurrencySymbol } = useBeneficiariesDropdown();

  return (
    <SearchableSelectAsync
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetBeneficiaries}
      size={size}
      required={required}
      disabled={disabled}
      externalParams={{
        limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
        ...externalParams,
      }}
      getOptionLabel={(option: any) => option?.bankAccountHolderName || option?.accountFriendlyName || ""}
      isOptionEqualToValue={(option: any, value: any) =>
        option?.id === value?.id
      }
      renderOption={((props: any, option: any, state: any) => {
        const { key, ...restProps } = props;
        const uniqueKey = option?.id 
          ? `beneficiary-${option.id}` 
          : option?.beneficiaryId 
          ? `beneficiary-${option.beneficiaryId}` 
          : `beneficiary-idx-${state?.index ?? 'unknown'}-${option?.accountNumber || option?.iban || ''}`;
        return (
          <BoxLayout
            component="li"
            key={uniqueKey}
            {...restProps}
            customStyles={beneficiaryAccountStyles?.selectOptionContainer}
          >
            <StackLayout
              direction="row"
              spacing={1.5}
              alignItems="center"
              customStyles={beneficiaryAccountStyles?.flexOne}
            >
              <Image
                src={getFlagImage(option?.currencyCode)}
                alt={option?.currencyCode || ""}
                width={32}
                height={32}
                style={beneficiaryAccountStyles?.imageStyle}
              />
              <BoxLayout
                customStyles={beneficiaryAccountStyles?.accountInfoContainer}
              >
                <CustomTypography
                  variant="textSmMedium"
                  color="grayscale.800"
                  customStyles={beneficiaryAccountStyles?.marginBottomSmall}
                >
                  {option?.bankAccountHolderName || ""}
                </CustomTypography>
                <CustomTypography
                  variant="textXs"
                  color="grayscale.500"
                  customStyles={beneficiaryAccountStyles?.marginBottomSmall}
                >
                  {option?.accountNumber || option?.iban || "---"}
                </CustomTypography>
                <CustomTypography
                  variant="textXs"
                  color="grayscale.500"
                >
                  {option?.bicSwift || "---"}
                </CustomTypography>
              </BoxLayout>
            </StackLayout>
            <StackLayout>
              <CustomTypography
                variant="textSmMedium"
                color="grayscale.800"
              >
                {option?.bankName || "---"}
              </CustomTypography>
            </StackLayout>
          </BoxLayout>
        );
      }) as any}
    />
  );
};

export default SingleSelectBeneficiariesDropdown;
