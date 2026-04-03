import { Box, Typography } from "@mui/material";
import React from "react";
import { HorizontalTabs } from "@root/components";
import useVerification from "./useVerification";
import SumsubDocuments from "./sumsub/sumsub-documents";
import CosmonyxDocuments from "./cosmonyx/cosmonyx-documents";
import { VerificationHistory } from "./verification-history";

const VerificationTab = () => {
  const { tabsArray, currentIndex, handleTabChange } = useVerification();

  return (
    <Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
          gap: { xs: "16px", md: "24px" },
          alignItems: { xs: "flex-start", md: "center" },
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="xsBold" color="grayscale.800" sx={{ mb: 1 }}>
            Verification
          </Typography>
          <Typography variant="body1" color="grayscale.500">
            Validate submitted documents and compliance verifications.
          </Typography>
        </Box>
      </Box>

      <HorizontalTabs
        tabsArray={tabsArray}
        index={currentIndex}
        onChange={handleTabChange}
      >
        <VerificationHistory />
        <SumsubDocuments />
        <CosmonyxDocuments />
      </HorizontalTabs>
    </Box>
  );
};

export default VerificationTab;
