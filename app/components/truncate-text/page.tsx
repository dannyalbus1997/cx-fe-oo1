"use client";

import { Typography, Box } from "@mui/material";
import { TruncateText } from "@root/components";

export default function TabsPage() {
  return (
    <Box sx={{ p: 3, mb: 2 }}>
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="textMd"
          sx={{ mt: 2, mb: 20, color: "text.primary", fontWeight: 800 }}
        >
          Truncate Text component
        </Typography>
      </Box>
      <Box sx={{ mt: 2 }}>
        <TruncateText
          text="This is a test text to check the truncate text component with size 20 and no retain text left and right"
          size="20"
        />
        <TruncateText
          text="This is a test text to check the truncate text component with size 13 and retain text left and right"
          size="13"
          retainTextLeft="This is a test text to check the truncate text component with size 13 and retain text left and right"
          retainTextRight="This is a test text to check the truncate text component with size 13 and retain text left and right"
        />
        <TruncateText
          text="This is a test text to check the truncate text component with size 10 and retain text left and right"
          size="10"
          retainTextLeft="This is a test text to check the truncate text component with size 10 and retain text left and right"
          retainTextRight="This is a test text to check the truncate text component with size 10 and retain text left and right"
        />
        <TruncateText
          text="This is a test text to check the truncate text component with size 5 and retain text left and right"
          size="5"
          retainTextLeft="This is a test text to check the truncate text component with size 5 and retain text left and right"
          retainTextRight="This is a test text to check the truncate text component with size 5 and retain text left and right"
        />
      </Box>
      <Box sx={{ mt: 5, mb: 2 }}>
        <Typography
          variant="textMd"
          sx={{ mt: 2, mb: 2, color: "text.primary", fontWeight: 800 }}
        >
          Truncate Text component with retain text left and right
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <TruncateText
          text="This is a test text to check the truncate text component with size 13 and retain text left and right"
          size="13"
          retainTextLeft="This is a test text to check the truncate text component with size 13 and retain text left and right"
          retainTextRight="This is a test text to check the truncate text component with size 13 and retain text left and right"
        />
        <TruncateText
          text="This is a test text to check the truncate text component with size 10 and retain text left and right"
          size="10"
          retainTextLeft="This is a test text to check the truncate text component with size 10 and retain text left and right"
          retainTextRight="This is a test text to check the truncate text component with size 10 and retain text left and right"
        />
      </Box>
    </Box>
  );
}
