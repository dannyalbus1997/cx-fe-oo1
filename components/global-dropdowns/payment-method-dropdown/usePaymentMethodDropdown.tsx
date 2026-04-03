import { useLazyGetPaymentMethodDropdownQuery } from '@root/services/app/common/global-dropdowns';

const usePaymentMethodDropdown = () => {
    const apiQueryGetPaymentMethodDropdown =
        useLazyGetPaymentMethodDropdownQuery();

    return (
        { apiQueryGetPaymentMethodDropdown }
    )
}

export default usePaymentMethodDropdown