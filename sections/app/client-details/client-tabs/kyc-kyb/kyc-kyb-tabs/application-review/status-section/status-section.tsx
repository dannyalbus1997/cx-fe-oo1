"use client";

import React from "react";
import { Box, Grid2, Typography } from "@mui/material";
import InfoCard from "./info-card";

interface StatusSectionProps {
  infoCardsData: Array<{
    id: number;
    title: string;
    value: string;
    chipColor?: "default" | "success" | "warning" | "error" | "info" | "inherit";
    showChip?: boolean;
    showLinkIcon?: boolean;
    showEditIcon?: boolean;
    showInfoIcon?: boolean;
    onEdit: () => void;
    backgroundColor?: string;
    textColor?: string;
  }>;
  lastUpdated?: string;
  approvalDate?: string;
}

const StatusSection: React.FC<StatusSectionProps> = ({
  infoCardsData,
  lastUpdated = "01-Dec-2025 4:35 PM",
  approvalDate = "2025-12-01",
}) => {
  return (
    <Box sx={{ backgroundColor: "white", p: 1.5, borderRadius: "16px" }}>
      {/* Main Content - Grid of Cards */}
      <Grid2 container spacing={2}>
        {infoCardsData.map((card) => (
          <Grid2 key={card.id} size={{ xxs: 12, sm: 6, md: 3 }}>
            <InfoCard
              title={card.title}
              value={card.value}
              chipColor={card.chipColor}
              onEdit={card.onEdit}
              backgroundColor={card.backgroundColor}
              textColor={card.textColor}
              showChip={card.showChip}
              showEditIcon={card.showEditIcon}
              showLinkIcon={card.showLinkIcon}
              showInfoIcon={card.showInfoIcon}
            />
          </Grid2>
        ))}
      </Grid2>

      {/* Footer Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: "auto",
          pt: 2,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="textXs" color="primary.900">
          Last Updated {lastUpdated}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="textXs" color="primary.900">
            Approval Date: {approvalDate}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default StatusSection;
