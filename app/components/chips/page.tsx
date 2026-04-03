import { Typography, Box } from "@mui/material";
import { ChipStatus } from "@root/components";

export default function ChipsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="textMd" sx={{ mt: 2, color: "text.secondary" }}>
        <ChipStatus
          label={"With Complaince"}
          variant="filled"
          type="error"
          size="small"
          shape="pill"
        />
      </Typography>
    </Box>
  );
}
