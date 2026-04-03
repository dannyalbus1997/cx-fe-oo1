export const getCurrencySymbol = (currencyCode: string) => {
    const symbols: Record<string, string> = {
        EUR: "€",
        GBP: "£",
        USD: "$",
    };
    return symbols[currencyCode] || currencyCode;
};