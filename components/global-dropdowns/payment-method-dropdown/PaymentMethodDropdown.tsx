"use client";
import { SearchableSelectAsync } from '@root/components/rhf';
import usePaymentMethodDropdown from './usePaymentMethodDropdown';

const PaymentMethodDropdown = (props: any) => {
    const {
        name = 'paymentMethodId',
        label = 'Payment Method',
        placeholder = 'Select Payment Method',
        size = 'small',
        required = false,
        disabled = false,
        externalParams = {},
    } = props;

    const { apiQueryGetPaymentMethodDropdown } = usePaymentMethodDropdown();

    return (
        <SearchableSelectAsync
            name={name}
            label={label}
            placeholder={placeholder}
            apiQuery={apiQueryGetPaymentMethodDropdown}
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

export default PaymentMethodDropdown;