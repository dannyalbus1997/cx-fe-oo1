import { useLazyGetCountriesDropdownQuery } from '@root/services/app/common/global-dropdowns';

const useCountriesDropdown = () => {
    const apiQueryGetCountries =
        useLazyGetCountriesDropdownQuery();

    return {
        apiQueryGetCountries,
    }
}

export default useCountriesDropdown

