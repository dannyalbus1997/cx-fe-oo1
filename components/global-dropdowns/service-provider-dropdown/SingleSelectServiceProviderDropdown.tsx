"use client";
import { SearchableSelectAsync } from '@root/components/rhf';
import useServiceProviderDropdown from './useSingleSelectServiceProviderDropdown';

const SingleSelectServiceProviderDropdown = (props: any) => {
    const {
        name = 'serviceProviderId',
        label = 'Service Provider',
        placeholder = 'Select service provider',
        size = 'small',
        required = false,
        disabled = false,
        externalParams = {},
    } = props;

    const { apiQueryGetServiceProviderdDropdown } = useServiceProviderDropdown();

    return (
        <SearchableSelectAsync
            name={name}
            label={label}
            placeholder={placeholder}
            apiQuery={apiQueryGetServiceProviderdDropdown}
            size={size}
            required={required}
            disabled={disabled}
            externalParams={externalParams}
            getOptionLabel={(option: any) => option?.name || ""}
            isOptionEqualToValue={(option: any, value: any) =>
                option?.id === value?.id
            }
        />
    );
};

export default SingleSelectServiceProviderDropdown;