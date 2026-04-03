import { Box, Grid2, Paper } from "@mui/material";
import { CommonCard, HorizontalTabs, CustomSkeleton } from "@root/components";
import React from "react";
import { motion, type Variants } from "framer-motion";
import { ONBOARDING_TABS_ARRAY } from "./on-boarding.data";
import AllTable from "./Tabs/all-table/all-table";
import LeadsTable from "./Tabs/leads-table";
import WithComplianceTable from "./Tabs/with-compliance-table";
import ApplicationsApprovedTable from "./Tabs/applications-approved-table";
import WithPartnerBankTable from "./Tabs/with-partner-bank-table";
import ApplicationsRejectedTable from "./Tabs/applications-rejected-table";
import { OnboardingChart } from "./chart";
import { AllLead } from "./all-leads";
import { useGetOnboardingGraphDataQuery, useGetOnboardingWidgetsDataQuery } from "@root/services/app/onboarding-api";

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const skeletonItemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.95 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const OnBoarding = () => {
  const { isLoading: isLoadingWidgets } = useGetOnboardingWidgetsDataQuery({
    type: "onboarding",
  });
  const { isLoading: isLoadingGraph } = useGetOnboardingGraphDataQuery({
    type: "onboarding",
  });

  const isLoading = isLoadingWidgets || isLoadingGraph;

  return (
    <Box>
      <Grid2
        container
        spacing={3}
        component={motion.div}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        sx={{
          py: 2,
          px: 0.5,
        }}
      >
        {isLoading ? (
          <>
            {/* AllLead Skeleton */}
            <Grid2 
              size={{ xs: 12, lg: 6 }} 
              component={motion.div} 
              variants={skeletonItemVariants}
            >
              <Grid2 container spacing={2} columnSpacing={3} rowSpacing={2}>
                {Array.from({ length: 6 }).map((_, index) => (
                  <Grid2 size={{ xs: 12, sm: 6 }} key={index}>
                    <Paper
                      component={motion.div}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                      elevation={0}
                      sx={{
                        display: "flex",
                        gap: 2,
                        alignItems: "center",
                        p: 3,
                        borderRadius: 2,
                        height: "100%",
                        bgcolor: "background.paper",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                      }}
                    >
                      <CustomSkeleton
                        variant="circular"
                        width={70}
                        height={70}
                        backgroundColor="grayscale.300"
                      />
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, flex: 1 }}>
                        <CustomSkeleton
                          width="60%"
                          height={16}
                          backgroundColor="grayscale.300"
                        />
                        <CustomSkeleton
                          width="40%"
                          height={24}
                          backgroundColor="grayscale.300"
                        />
                      </Box>
                    </Paper>
                  </Grid2>
                ))}
              </Grid2>
            </Grid2>
            {/* OnboardingChart Skeleton */}
            <Grid2 
              size={{ xs: 12, lg: 6 }}
            >
              <Paper
                component={motion.div}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: "background.paper",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                }}
              >
                <CustomSkeleton
                  width="30%"
                  height={28}
                  backgroundColor="grayscale.300"
                  customStyles={{ mb: 2 }}
                />
                <CustomSkeleton
                  width="100%"
                  height={350}
                  backgroundColor="grayscale.300"
                  variant="rounded"
                />
              </Paper>
            </Grid2>
          </>
        ) : (
          <>
            <Grid2 
              size={{ xs: 12, lg: 6 }}
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <AllLead />
            </Grid2>
            <Grid2 
              size={{ xs: 12, lg: 6 }}
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              <OnboardingChart />
            </Grid2>
          </>
        )}
      </Grid2>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        whileHover={{
          scale: 1.01,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
        }}
      >
        <CommonCard 
          sx={{
            transition: "box-shadow 0.3s ease",
            "&:hover": {
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
            },
          }}
        >
          <HorizontalTabs
            tabsArray={ONBOARDING_TABS_ARRAY}
            index={0}
            iconPosition="end"
          >
            <AllTable />
            <LeadsTable />
            <WithComplianceTable />
            <ApplicationsApprovedTable />
            <WithPartnerBankTable />
            <ApplicationsRejectedTable />
          </HorizontalTabs>
        </CommonCard>
      </Box>
    </Box>
  );
};

export default OnBoarding;
