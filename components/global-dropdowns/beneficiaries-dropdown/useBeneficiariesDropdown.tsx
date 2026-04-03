import { EUR, GBP } from '@root/images';
import { useLazyGetBenificiariesDropdownQuery } from '@root/services/app/common/global-dropdowns';
import React from 'react'

const useBeneficiariesDropdown = () => {
    const apiQueryGetBeneficiaries =
        useLazyGetBenificiariesDropdownQuery();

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
            apiQueryGetBeneficiaries,
            getFlagImage,
            getCurrencySymbol,
        }
    )
}

export default useBeneficiariesDropdown

