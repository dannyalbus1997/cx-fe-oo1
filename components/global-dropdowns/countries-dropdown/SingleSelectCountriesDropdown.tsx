"use client";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import useCountriesDropdown from './useCountriesDropdown';

export const SingleSelectCountriesDropdown = (props: any) => {
  const {
    name = 'country',
    label = 'Country',
    placeholder = 'Select Country',
    size = 'small',
    externalParams = {},
    required = false,
    disabled = false,
    sx,
    slotProps,
    ...other
  } = props;

  const { apiQueryGetCountries } = useCountriesDropdown();

  const mergedSlotProps = {
    ...slotProps,
    input: {
      ...(slotProps?.input || {}),
      ...(sx && { sx }),
    },
  };

  return (
    <SearchableSelectAsync
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetCountries}
      size={size}
      required={required}
      disabled={disabled}
      externalParams={{
        limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
        ...externalParams,
      }}
      getOptionLabel={(option: any) => option?.name || option?.label}
      isOptionEqualToValue={(option: any, value: any) =>
        option?.alpha2 === value?.alpha2 || 
        option?.isoCode === value?.isoCode ||
        option?.id === value?.id
      }
      slotProps={mergedSlotProps}
      {...other}
    />
  );
};

export default SingleSelectCountriesDropdown;

