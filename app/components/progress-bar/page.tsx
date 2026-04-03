import { Box, Stack } from "@mui/material";
import { CommonCircularProgress, CommonLinearProgress } from "@root/components";

export default function ProgressBarPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack spacing={5} direction="column">
        <CommonLinearProgress
          variant="determinate"
          value={20}
          height={10}
          width="100%"
        />

        <CommonLinearProgress
          value={4}
          height={10}
          totalValue={5}
          showLabel={true}
          variant="determinate"
          progressBarColor="secondary.main"
          backgroundBarColor="grayscale.100"
        />

        <CommonCircularProgress
          value={0}
          size={40}
          progressBarColor="secondary.main"
        />

        <CommonCircularProgress
          variant="determinate"
          value={80}
          size={40}
          progressBarColor="secondary.main"
          thickness={3}
        />
      </Stack>
    </Box>
  );
}
