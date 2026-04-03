import { useLazyGetServiceProvidserDropdownQuery } from '@root/services/app/common/global-dropdowns';

const useServiceProviderDropdown = () => {
    const apiQueryGetServiceProviderdDropdown =
        useLazyGetServiceProvidserDropdownQuery();

    return (
        { apiQueryGetServiceProviderdDropdown }
    )
}

export default useServiceProviderDropdown