"use client";
import SearchableSelect from "@components/rhf/SearchableSelect";
import SearchableSelectMultiple from "@components/rhf/SearchableSelectMultiple";
import RHFTextField from "@components/rhf/TextField";
import {
  Box,
  CircularProgress,
  Grid,
  Link,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import { RhfCheckbox, RHFTelInput } from "@root/components";
import { paths } from "@root/path";
import { Country } from "country-state-city";
import { stepContent } from "../signup-data";
export const renderStepContent = (
  step: number,
  {
    isEmailExistsLoading,
    isInviteSignup,
  }: { isEmailExistsLoading: boolean; isInviteSignup?: boolean }
) => {
  const spacing = 2.2;
  switch (step) {
    case 0:
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mx: "auto",
            px: 2,
          }}
        >
          <Typography
            variant="xsMedium"
            sx={{ mb: 1, fontWeight: 600, textAlign: "center" }}
          >
            {stepContent[0].title}
          </Typography>
          <Typography
            variant="textMd"
            sx={{ mb: 4, color: "text.secondary", textAlign: "center" }}
          >
            {stepContent[0].description}
          </Typography>
          <Grid container spacing={spacing} sx={{ width: "100%" }}>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="legalName"
                label="What is the full registered legal name of your entity?"
                required
                placeholder="Please provide your full legal name of your entity"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="tradingName"
                label="What is the registered trading name of your entity?"
                placeholder="Please provide any trading name if applicable"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="firstName"
                label="What is the given name of the authorised representative?"
                required
                placeholder="Enter Your First Name"
                  slotProps={{
          input: {
            readOnly: isInviteSignup,
          },
        }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="lastName"
                label="What is the surname of the authorised representative?"
                required
                placeholder="Enter Your Last Name"
                 slotProps={{
          input: {
            readOnly: isInviteSignup,
          },
        }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTelInput
                name="phone"
                outerLabel="What is the primary contact number for your business?"
                required
                placeholder="Enter Your Phone Number"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="email"
                label="What is the official email address?"
                type="email"
                required
                placeholder="Enter Your Email"
               slotProps={{
          input: {
            readOnly: isInviteSignup,
            endAdornment: isEmailExistsLoading ? (
              <CircularProgress size={20} />
            ) : undefined,
          },
        }}
              />
            </Grid>
          </Grid>
        </Box>
      );

    case 1:
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mx: "auto",
            px: 2,
          }}
        >
          <Typography
            variant="xsMedium"
            sx={{ mb: 1, fontWeight: 600, textAlign: "center" }}
          >
            {stepContent[1].title}
          </Typography>
          <Typography
            variant="textMd"
            sx={{ mb: 4, color: "text.secondary", textAlign: "center" }}
          >
            {stepContent[1].description}
          </Typography>
          <Grid container spacing={spacing} sx={{ width: "100%" }}>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="companyWebsiteUrl"
                label="Company website URL"
                required
                placeholder="Enter your company website URL"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="businessRegistrationNumber"
                label="What is the business registration number?"
                required
                placeholder="Enter business registration number"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="registeredAddress"
                label="What is the official registered address of your entity?"
                required
                placeholder="Enter the official registered address of your entity"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelectMultiple
                name="countryOfIncorporation"
                label="Which country is the business incorporated?"
                required
                placeholder="Select country"
                options={Country.getAllCountries()}
                getOptionLabel={(c: any): string => {
                  if (!c) return "";
                  return c?.name || c?.country || "";
                }}
                isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="industry"
                label="Which industry is your business in?"
                required
                placeholder="Enter industry details"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelect
                name="annualTurnover"
                label="What is your actual/estimated annual turnover?"
                required
                placeholder="Select"
                options={[
                  "Less than $100,000",
                  "$100,000 - $500,000",
                  "$500,000 - $1,000,000",
                  "$1,000,000 - $5,000,000",
                  "$5,000,000 - $10,000,000",
                  "$10,000,000 - $50,000,000",
                  "More than $50,000,000",
                ]}
                getOptionLabel={(option: any): string => {
                  if (option === null || option === undefined) return "";
                  if (typeof option === "string") return option;
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
          </Grid>
        </Box>
      );
    case 2:
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mx: "auto",
            px: 2,
          }}
        >
          <Typography
            variant="xsMedium"
            sx={{ mb: 1, fontWeight: 600, textAlign: "center" }}
          >
            {stepContent[2].title}
          </Typography>
          <Typography
            variant="textMd"
            sx={{ mb: 4, color: "text.secondary", textAlign: "center" }}
          >
            {stepContent[2].description}
          </Typography>
          <Grid
            container
            spacing={spacing}
            sx={{ width: "100%", alignItems: "center" }}
          >
            <Grid item xs={12} sm={6}>
              <SearchableSelect
                name="averageTradeSize"
                label="What is average expected trade size? "
                required
                placeholder="Select"
                options={[
                  "Less than $1,000",
                  "$1,000 - $5,000",
                  "$5,000 - $10,000",
                  "$10,000 - $50,000",
                  "$50,000 - $100,000",
                  "$100,000 - $500,000",
                  "More than $500,000",
                ]}
                getOptionLabel={(option: any): string => {
                  if (option === null || option === undefined) return "";
                  if (typeof option === "string") return option;
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelect
                name="transactionFrequency"
                label="What is the expected frequency of your transactions with Cosmonyx?"
                required
                placeholder="Select"
                options={[
                  "Daily",
                  "Weekly",
                  "Bi-weekly",
                  "Monthly",
                  "Quarterly",
                  "Annually",
                  "As needed",
                ]}
                getOptionLabel={(option: any): string => {
                  // Direct inline implementation to ensure it always returns a string
                  if (option === null || option === undefined) {
                    return "";
                  }
                  if (typeof option === "string") {
                    return option;
                  }
                  if (typeof option === "object") {
                    if (option?.label) return String(option.label);
                    if (option?.name) return String(option.name);
                    if (option?.value) return String(option.value);
                  }
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelectMultiple
                name="servicesInterested"
                label="What type of services are you interested in? "
                required
                placeholder="Select"
                options={[
                  "Payments",
                  "FX Services",
                  "Digital Assets Trading",
                  "Crypto Settlement",
                  "Treasury Management",
                  "All Services",
                ]}
                getOptionLabel={(option: any): string => {
                  // Direct inline implementation to ensure it always returns a string
                  if (option === null || option === undefined) {
                    return "";
                  }
                  if (typeof option === "string") {
                    return option;
                  }
                  if (typeof option === "object") {
                    if (option?.label) return String(option.label);
                    if (option?.name) return String(option.name);
                    if (option?.value) return String(option.value);
                  }
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelectMultiple
                name="mainReasonsForService"
                label="What are the main reasons for using our services? "
                required
                placeholder="Select"
                options={[
                  "Cost Efficiency",
                  "Speed of Transactions",
                  "Global Reach",
                  "Regulatory Compliance",
                  "Technology Infrastructure",
                  "Integration Capabilities",
                ]}
                getOptionLabel={(option: any): string => {
                  if (option === null || option === undefined) return "";
                  if (typeof option === "string") return option;
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelect
                name="annualRevenueTradeAmount"
                label="Approximately what amount of your annual revenue do you expect to trade or settle through Cosmonyx services? "
                required
                placeholder="Select"
                options={[
                  "Less than $100,000",
                  "$100,000 - $500,000",
                  "$500,000 - $1,000,000",
                  "$1,000,000 - $5,000,000",
                  "$5,000,000 - $10,000,000",
                  "$10,000,000 - $50,000,000",
                  "More than $50,000,000",
                ]}
                getOptionLabel={(option: any): string => {
                  if (option === null || option === undefined) return "";
                  if (typeof option === "string") return option;
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
          </Grid>
        </Box>
      );
    case 3:
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            px: 2,
            mx: "auto",
          }}
        >
          <Typography
            variant="xsMedium"
            sx={{ mb: 1, fontWeight: 600, textAlign: "center" }}
          >
            {stepContent[3].title}
          </Typography>
          <Typography
            variant="textMd"
            sx={{ mb: 4, color: "text.secondary", textAlign: "center" }}
          >
            {stepContent[3].description}
          </Typography>
          <Grid
            container
            spacing={spacing}
            sx={{ width: "100%", alignItems: "center" }}
          >
            <Grid item xs={12} sm={6}>
              <SearchableSelect
                name="sourceOfFunds"
                label="What is the source of funds for your transactions with Cosmonyx?"
                required
                placeholder="Select"
                options={[
                  "Business Revenue",
                  "Investment Income",
                  "Trading Profits",
                  "Loan Proceeds",
                  "Other Income",
                ]}
                getOptionLabel={(option: any): string => {
                  if (option === null || option === undefined) return "";
                  if (typeof option === "string") return option;
                  const result = String(option || "");
                  return result === "undefined" || result === "null"
                    ? ""
                    : result;
                }}
                isOptionEqualToValue={(option, value) => option === value}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SearchableSelectMultiple
                name="primaryOperatingCountries"
                label="Which countries does your business primarily operate in? "
                required
                placeholder="Select"
                options={Country.getAllCountries()}
                getOptionLabel={(c: any): string => {
                  if (!c) return "";
                  return c?.name || c?.country || "";
                }}
                isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
              />
            </Grid>
            <Grid item xs={12} mt={1.5}>
              <SearchableSelectMultiple
                name="cryptoAssetDestinationCountries"
                label="Which countries will you be sending your crypto assets to? "
                // required
                placeholder="Select"
                options={Country.getAllCountries()}
                getOptionLabel={(c: any): string => {
                  if (!c) return "";
                  return c?.name || c?.country || "";
                }}
                isOptionEqualToValue={(o, v) => o?.isoCode === v?.isoCode}
              />
            </Grid>
            <Grid item xs={12} >
              <RHFTextField
                name="businessActivitiesDescription"
                label="Please provide a detailed description of your company's business activities"
                required
                placeholder="Enter description..."
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RhfCheckbox
                name="agreeToTerms"
                label={
                  <Typography
                    variant="textSm"
                  
                  >
                    Do you agree to our{" "}
                    <MuiLink
                      component={Link}
                      target="_blank"
                      href={paths.termsAndConditions}
                      sx={{ textDecoration: "none" }}
                    >
                      Terms and Conditions
                    </MuiLink>
                    ?
                  </Typography>
                }
                required
              />
            </Grid>
          </Grid>
        </Box>
      );
    // case 4:
    //   return (
    //     <Box
    //       sx={{
    //         display: "flex",
    //         flexDirection: "column",
    //         alignItems: "center",
    //         maxWidth: "350px",
    //         mx: "auto",
    //       }}
    //     >
    //       <Typography
    //         variant="xsMedium"
    //         sx={{ mb: 1, fontWeight: 600, textAlign: "center" }}
    //       >
    //         {stepContent[5].title}
    //       </Typography>
    //       <Typography
    //         variant="textMd"
    //         sx={{ mb: 4, color: "text.secondary", textAlign: "center" }}
    //       >
    //         {stepContent[5].description}
    //       </Typography>
    //       <Stack spacing={2} sx={{ width: "100%" }}>
    //         <Typography
    //           variant="textMd"
    //           sx={{ mb: 1, fontWeight: 500, textAlign: "left" }}
    //         >
    //           Do you agree to our terms and conditions?
    //         </Typography>
    //         <RHFRadioGroup
    //           name="agreeToTerms"
    //           options={[
    //             { value: "accept", label: "Accept" },
    //             { value: "don't accept", label: "Don't accept" },
    //           ]}
    //           row={false}
    //           required
    //         />
    //       </Stack>
    //     </Box>
    //   );
    default:
      return null;
  }
};
