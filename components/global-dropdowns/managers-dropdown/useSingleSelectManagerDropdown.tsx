import { useLazyGetAccountManagersQuery } from '@root/services/app/companies/companies.api';

const useSingleSelectManagerDropdown = () => {
    const apiQueryGetManagers = useLazyGetAccountManagersQuery();

    return {
        apiQueryGetManagers,
    };
};

export default useSingleSelectManagerDropdown;

