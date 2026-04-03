import { useLazyGetCurrenciesDropdownQuery } from '@root/services/app/common/global-dropdowns';

const useCurrenciesDropdown = () => {
    const apiQueryGetCurrencies =
        useLazyGetCurrenciesDropdownQuery();

    return {
        apiQueryGetCurrencies,
    }
}

export default useCurrenciesDropdown

