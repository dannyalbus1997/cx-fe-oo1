import React from "react";
import { OpenPaydLogo, ClearJunctionLogo } from "@root/images";
import { useGetServiceProviderListQuery } from "@root/services/app/service-provider/service-provider-api";
import type { ServiceProvider as APIServiceProvider } from "@root/services/app/service-provider/service-provider-api";

interface ServiceProviderData {
  id: string;
  name: string;
  description: string;
  logo: any;
  currencies: string[];
  paymentMethods: Record<string, string[]>;
}

// Map provider codes to their logos
const getProviderLogo = (code: string) => {
  const logoMap: Record<string, any> = {
    openpayd: OpenPaydLogo,
    clearjunction: ClearJunctionLogo,
  };
  return logoMap[code.toLowerCase()] || OpenPaydLogo;
};

// Map provider codes to descriptions
const getProviderDescription = (code: string, name: string) => {
  const descriptionMap: Record<string, string> = {
    openpayd: "Fast and secure payment processing across Europe and UK",
    clearjunction: "Comprehensive payment solutions with extended capabilities",
    fiatrepublic: "Compliant fiat payment infrastructure for global banking and payouts"
  };
  return descriptionMap[code.toLowerCase()] || `${name} payment processing services`;
};

// Transform API response to component format
const transformServiceProviderData = (apiData: APIServiceProvider[]): ServiceProviderData[] => {
  return apiData.map((provider) => {
    // Extract currencies from payments array
    const currencies = provider.payments.map((payment) => payment.code);

    // Transform payment methods to Record<string, string[]>
    const paymentMethods: Record<string, string[]> = {};
    provider.payments.forEach((payment) => {
      paymentMethods[payment.code] = payment.paymentMethods.map((pm) => pm.name);
    });

    return {
      id: provider.code,
      name: provider.name,
      description: getProviderDescription(provider.code, provider.name),
      logo: getProviderLogo(provider.code),
      currencies,
      paymentMethods,
    };
  });
};

const useServiceProvider = () => {
  // Fetch service providers from API
  const { data, isLoading, isError, error } = useGetServiceProviderListQuery();

  // Transform API data to component format
  const serviceProviders: ServiceProviderData[] = React.useMemo(() => {
    if (!data?.data) return [];
    return transformServiceProviderData(data.data);
  }, [data]);

  // State to track selected currency for each provider
  const [selectedCurrencies, setSelectedCurrencies] = React.useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    serviceProviders.forEach((provider) => {
      initial[provider.id] = provider.currencies[0] || "EUR";
    });
    return initial;
  });

  // Update selected currencies when service providers data changes
  React.useEffect(() => {
    if (serviceProviders.length > 0) {
      setSelectedCurrencies((prev) => {
        const updated = { ...prev };
        serviceProviders.forEach((provider) => {
          if (!updated[provider.id] && provider.currencies.length > 0) {
            updated[provider.id] = provider.currencies[0];
          }
        });
        return updated;
      });
    }
  }, [serviceProviders]);

  const handleCurrencySelect = (providerId: string, currency: string) => {
    setSelectedCurrencies((prev) => ({
      ...prev,
      [providerId]: currency,
    }));
  };

  return {
    selectedCurrencies,
    handleCurrencySelect,
    serviceProviders,
    isLoading,
    isError,
    error,
  };
};

export default useServiceProvider;
