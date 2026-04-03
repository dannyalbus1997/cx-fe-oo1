import React from "react";
import { Grid2 } from "@mui/material";
import ServiceProviderCard from "../service-provider-card";
import useCryptoServiceProvider from "./use-crypto-service-provider";

function CryptoServiceProvider() {
    const { selectedCurrencies, handleCurrencySelect, serviceProviders } =
        useCryptoServiceProvider();

    return (
        <Grid2 container spacing={1}>
            {serviceProviders.map((provider) => (
                <Grid2 key={provider.id} size={{ xs: 12, md: 6, lg: 6, xl: 4 }}>
                    <ServiceProviderCard
                        name={provider.name}
                        description={provider.description}
                        logo={provider.logo}
                        currencies={provider.currencies}
                        selectedCurrency={selectedCurrencies[provider.id]}
                        paymentMethods={provider.paymentMethods}
                        onCurrencySelect={(currency) =>
                            handleCurrencySelect(provider.id, currency)
                        }
                        secondarySectionLabel="Network"
                    />
                </Grid2>
            ))}
        </Grid2>
    );
}

export default CryptoServiceProvider;
