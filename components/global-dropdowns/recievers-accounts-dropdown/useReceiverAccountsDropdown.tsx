import { EUR, GBP } from '@root/images';
import { useLazyGetReceiverAccountsDropdownQuery } from '@root/services/app/common/global-dropdowns';
import React from 'react'

const useReceiverAccountsDropdown = () => {
    const apiQueryGetReceiverAccount =
        useLazyGetReceiverAccountsDropdownQuery();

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
            apiQueryGetReceiverAccount,
            getFlagImage,
            getCurrencySymbol,
        }
    )
}

export default useReceiverAccountsDropdown

