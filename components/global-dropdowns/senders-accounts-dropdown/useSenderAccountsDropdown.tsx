import { EUR, GBP } from '@root/images';
import { useLazyGetSendersAccountDropdownQuery } from '@root/services/app/common/global-dropdowns';
import React from 'react'

const useSenderAccountsDropdown = () => {
    const apiQueryGetSendersAccount =
        useLazyGetSendersAccountDropdownQuery();

    const getFlagImage = (currencyCode: string) => {
        if (currencyCode === "GBP") return GBP;
        if (currencyCode === "EUR") return EUR;
        return GBP;
    };

    const getCurrencySymbol = (currencyCode: string) => {
        if (currencyCode === "GBP") return "£";
        if (currencyCode === "EUR") return "€";
        return "£";
    };
    return (
        {
            apiQueryGetSendersAccount,
            getFlagImage,
            getCurrencySymbol,
        }
    )
}

export default useSenderAccountsDropdown