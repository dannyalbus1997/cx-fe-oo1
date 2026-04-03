import type { GetBeneficiariesResponse } from "../fiat-beneficiaries-interface";

export const transformBeneficiaries = (beneficiariesResponse: GetBeneficiariesResponse | undefined) => {
  const beneficiaries = beneficiariesResponse?.data?.records ?? [];
  return beneficiaries.map((beneficiary: any) => {
    const beneficiaryAccounts = beneficiary?.beneficiaryAccounts ?? [];

    const beneficiaryType = (beneficiary?.type ?? beneficiary?.beneficiaryType ?? "").toLowerCase();
   
    const fullName = beneficiaryType === "corporate"
      ? beneficiary.companyName
        ?? beneficiary.friendlyName
        ?? beneficiary.name
        ?? beneficiary.beneficiaryName
        ?? ""
      : beneficiary.firstName && beneficiary.lastName
        ? `${beneficiary.firstName} ${beneficiary.lastName}`.trim()
        : beneficiary.firstName
          ?? beneficiary.lastName
          ?? beneficiary.friendlyName
          ?? beneficiary.name
          ?? beneficiary.beneficiaryName
          ?? "";

    const typeRaw = beneficiary?.type ?? beneficiary?.beneficiaryType;
    const type = typeRaw ? typeRaw.charAt(0).toUpperCase() + typeRaw.slice(1).toLowerCase() : "";

    const accountCurrencies = beneficiaryAccounts
      .map((account: any) => account?.currencyCode)
      .filter(Boolean);
    const beneficiaryCurrencies = beneficiary?.currency
      ? (Array.isArray(beneficiary.currency) ? beneficiary.currency : [beneficiary.currency])
      : [];
    const currency = Array.from(
      new Set([
        ...accountCurrencies,
        ...beneficiaryCurrencies.filter(Boolean),
        ...(beneficiary?.currencyCode ? [beneficiary.currencyCode] : []),
      ])
    );

    const accounts = beneficiaryAccounts.map((account: any) => {
      const namesFromData = (account?.paymentMethodData ?? [])
        .map((pm: any) => pm?.name)
        .filter(Boolean);
      const namesFromLegacy = (account?.benificiaryAccountWithPaymentMethod ?? [])
        .map((item: any) => item?.paymentMethod?.name)
        .filter(Boolean);
      const paymentMethods = Array.from(new Set([...namesFromData, ...namesFromLegacy]));
      const paymentMethodSlugs = Array.isArray(account?.paymentMethodSlugs) ? account.paymentMethodSlugs : [];

      return {
        id: account?.id ?? account?._id,
        accountFriendlyName: account?.accountFriendlyName ?? account?.bankAccountHolderName ?? fullName,
        currencyCode: account?.currencyCode,
        iban: account?.iban,
        bic: account?.bicSwift ?? account?.bic,
        accountNumber: account?.accountNumber,
        createdAt: account?.createdAt ?? account?.created,
        paymentMethods: paymentMethods.length > 0 ? paymentMethods : undefined,
        paymentMethodSlugs: paymentMethodSlugs.length > 0 ? paymentMethodSlugs : undefined,
      };
    });

    const dateCreated = beneficiary?.dateCreated ?? beneficiary?.createdAt ?? beneficiary?.created;

    return {
      id: beneficiary?.id ?? beneficiary?._id ?? beneficiary?.beneficiaryId,
      name: fullName,
      type: type,
      currency: currency,
      transferMethods: Array.isArray(beneficiary?.transferMethods)
        ? beneficiary.transferMethods
        : beneficiary?.transferMethod
          ? [beneficiary.transferMethod]
          : [],
      accounts,
      dateCreated: dateCreated,
    };
  }).filter((beneficiary: any) => beneficiary.id); 
};

