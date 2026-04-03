"use client";

import { Typography, Box } from "@mui/material";
import { RecordCountChip } from "@root/components";

export default function TabsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="textMd"
        sx={{ mt: 2, mb: 5, color: "text.primary", fontWeight: 800 }}
      >
        Record Count Chip
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <RecordCountChip
          totalCount={10}
          recordName="Files"
          recordNameVariant="body1"
          recordNameFontWeight={600}
        />
        <RecordCountChip
          totalCount={100}
          recordName="Files"
          recordNameVariant="body1"
          recordNameFontWeight={600}
          chipSize="small"
        />
        <RecordCountChip
          totalCount={1000}
          recordName="Files"
          recordNameVariant="body1"
          recordNameFontWeight={600}
          chipSize="medium"
        />
        <RecordCountChip
          totalCount={10000}
          recordName="Files"
          recordNameVariant="body1"
          recordNameFontWeight={600}
          chipSize="large"
        />
      </Box>
    </Box>
  );
}
