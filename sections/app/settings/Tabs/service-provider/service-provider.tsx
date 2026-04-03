import { BoxLayout, CustomTypography, ApiRequestFlow } from "@root/components";
import React, { useState } from "react";
import { Box, Grid2, Tabs, Tab } from "@mui/material";
import ServiceProviderCard from "./service-provider-card";
import useServiceProvider from "./use-service-provider";
import CryptoServiceProvider from "./crypto-service-provider/crypto-service-provider";

type TabType = "fiat" | "crypto";

function ServiceProvider() {
  const [activeTab, setActiveTab] = useState<TabType>("fiat");
  const { selectedCurrencies, handleCurrencySelect, serviceProviders, isLoading, isError, error } = useServiceProvider();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: TabType) => {
    setActiveTab(newValue);
  };

  return (
    <BoxLayout>
      <Box sx={{ mb: "24px" }}>
        <CustomTypography variant="xsBold" sx={{ mb: 1 }}>
          Service Provider
        </CustomTypography>
        <CustomTypography variant="textMd">
          Payment processing partners detail.
        </CustomTypography>
      </Box>

      {/* Tabs for Fiat and Crypto */}
      <Box sx={{ borderBottom: 3, borderColor: "#E7E9EB", mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Fiat" value="fiat" />
          <Tab label="Crypto" value="crypto" />
        </Tabs>
      </Box>

      {/* Fiat Tab Content */}
      {activeTab === "fiat" && (
        <ApiRequestFlow
          showLoader={isLoading}
          hasError={isError}
          hasNoData={!isLoading && !isError && serviceProviders.length === 0}
          errorMessage={error ? "Failed to load service providers. Please try again." : ""}
          noDataMessage="No service providers available."
          loadersLength={3}
          gridLoader={{ sm: 12, md: 6, lg: 6, xl: 4 }}
        >
          <Grid2 container spacing={1}>
            {serviceProviders?.map((provider) => (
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
                />
              </Grid2>
            ))}
          </Grid2>
        </ApiRequestFlow>
      )}

      {/* Crypto Tab Content */}
      {activeTab === "crypto" && (
        <CryptoServiceProvider />
      )}
    </BoxLayout>
  );
}

export default ServiceProvider;
