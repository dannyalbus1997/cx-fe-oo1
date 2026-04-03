"use client";

import { CommonSearch } from "@root/components";
import { Box } from "@mui/material";

export default function OnboardingSearchField() {
  return (
    <Box sx={{ minWidth: "200px", maxWidth: "400px" }}>
      <CommonSearch
        label="Search..."
        placeholder="Search..."
        startAdornment
        endAdornment={false}
        width="100%"
        minWidth={300}
      />
    </Box>
  );
}
