"use client";
import {
  BoxLayout,
  Button,
  EmptyStateCard,
  PlusIcon,
  TableSkeleton,
} from "@root/components";
import { Box, Card, Typography } from "@mui/material";
import useAccountIntegrationFee from "./use-account-integration-fee";
import AccountIntegrationsFees from "./account-integrations-fees/account-integrations-fees";
import useAccountIntegrationsFees from "./account-integrations-fees/use-account-integrations-fees";

function AccountIntegrationFee() {
  const { handleAddFeePlan } = useAccountIntegrationFee();
  const { feePlanResponse , isLoading, totalPages } = useAccountIntegrationsFees();
  const hasFeePlans = (feePlanResponse?.data?.records?.length ?? 0) > 0 || (totalPages ?? 0) > 1;
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        flexDirection={{ xs: "column", sm: "row" }}
      >
        <Box display="flex" flexDirection="column">
          <Typography variant="xlBold" color="grayscale.800">
            Account Integration Fee
          </Typography>
          <Typography variant="textMd" color="grayscale.500" mt={0.5}>
            New account fee setup
          </Typography>
        </Box>
        {hasFeePlans && (
          <Box>
            <Button
              variant="contained"
              sx={{ width: { xs: "100%", sm: "auto" } }}
              onClick={handleAddFeePlan}
            >
              Add Fee Plan
            </Button>
          </Box>
        )}
      </Box>

      <Card
        sx={{
          bgcolor: "common.white",
          boxShadow: 3,
          p: 2.4,
          mt: 1.2,
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          borderRadius: "16px",
        }}
      >
        <Box
          sx={{
            overflowY: "auto",
            overflowX: "hidden",
            flex: 1,
          }}
        >
          <BoxLayout>
            {isLoading ? (
              <TableSkeleton length={5} />
            ) : hasFeePlans ? (
              <AccountIntegrationsFees />
            ) : (
              <EmptyStateCard
                icon={<PlusIcon height="40px" width="40px" iconColor="black" />}
                title="Create New Fee Plan"
                subtitle="Set up fees for new account creation."
                buttonText="Add Fee Plan"
                onButtonClick={handleAddFeePlan}
              />
            )}
          </BoxLayout>
        </Box>
      </Card>
    </Box>
  );
}

export default AccountIntegrationFee;
