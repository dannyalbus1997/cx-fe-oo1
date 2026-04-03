import React from "react";
import { UtilaLogo, ScryptLogo } from "@root/images";

interface CryptoServiceProviderData {
    id: string;
    name: string;
    description: string;
    logo: any;
    currencies: string[];
    paymentMethods: Record<string, string[]>; 
}

const cryptoProviders: CryptoServiceProviderData[] = [
    {
        id: "utila",
        name: "Utila",
        description: "Advanced digital currency solutions for seamless transactions",
        logo: UtilaLogo,
        currencies: ["USDT", "USDC"],
        paymentMethods: {
            USDT: ["ERC20", "TRC20"],
            USDC: ["ERC20", "TRC20"],
        },
    },
    {
        id: "scrypt",
        name: "Scrypt",
        description: "Secure cryptocurrency payment processing with multi-chain support",
        logo: ScryptLogo,
        currencies: ["USDT", "USDC"],
        paymentMethods: {
            USDT: ["ERC20", "TRC20"],
            USDC: ["ERC20", "TRC20"],
        },
    },
];

const useCryptoServiceProvider = () => {
    const [selectedCurrencies, setSelectedCurrencies] = React.useState<Record<string, string>>(() => {
        const initial: Record<string, string> = {};
        cryptoProviders.forEach((provider) => {
            initial[provider.id] = provider.currencies[0] || "USDT";
        });
        return initial;
    });

    const handleCurrencySelect = (providerId: string, currency: string) => {
        setSelectedCurrencies((prev) => ({
            ...prev,
            [providerId]: currency,
        }));
    };

    return {
        selectedCurrencies,
        handleCurrencySelect,
        serviceProviders: cryptoProviders,
    };
};

export default useCryptoServiceProvider;
