"use client";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import useCurrenciesDropdown from './useCurrenciesDropdown';

export const SingleSelectCurrenciesDropdown = (props: any) => {
  const {
    name = 'currencyCode',
    label = 'Currency',
    placeholder = 'Select Currency',
    size = 'small',
    externalParams = {},
    required = false,
    disabled = false,
    ...other
  } = props;

  const { apiQueryGetCurrencies } = useCurrenciesDropdown();

  return (
    <SearchableSelectAsync
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetCurrencies}
      size={size}
      required={required}
      disabled={disabled}
      externalParams={{
        limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
        ...externalParams,
      }}
      getOptionLabel={(option: any) => option?.label || `${option?.code} - ${option?.name}`}
      isOptionEqualToValue={(option: any, value: any) =>
        option?.code === value?.code || option?.id === value?.id
      }
      {...other}
    />
  );
};

export default SingleSelectCurrenciesDropdown;

