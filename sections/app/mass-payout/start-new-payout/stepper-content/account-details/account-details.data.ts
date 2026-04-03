import { EUR, GBP } from "@root/images";

export const transferMethodOptionsByCurrency = {
  EUR: [
    { _id: "swift", label: "SWIFT" },
    { _id: "sepa", label: "SEPA" },
  ],
  GBP: [
    { _id: "faster-payments", label: "Faster Payments" },
  ],
};

export const currencyToImage: Record<string, { src: string; alt: string }> = {
  EUR: { src: EUR.src, alt: "EUR Flag" },
  GBP: { src: GBP.src, alt: "GBP Flag" },
};

export function formatBalanceForCurrency(currency: string, amount: string): string {
  const num = parseFloat(amount);
  if (currency === "GBP") return `£ ${num.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`;
  if (currency === "EUR") return `€ ${num.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`;
  return `${currency} ${num.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`;
}

export function buildCurrencyCardsFromSummary(
  summary: Array<{ currency: string; amount: string }> | undefined
) {
  if (!summary?.length) return [];
  const imageMap = currencyToImage;
  return summary?.map(({ currency, amount }) => {
    const img = imageMap[currency];
    return {
      value: currency,
      label: currency,
      balance: formatBalanceForCurrency(currency, amount),
      imageSrc: img?.src ?? "",
      imageAlt: img?.alt ?? `${currency} Flag`,
    };
  });
}
