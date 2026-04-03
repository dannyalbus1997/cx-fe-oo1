import { Box, LinearProgress, Typography } from "@mui/material";
import { DynamicImportLoadersI } from "./DynamicImportLoaders.interface";

const DynamicImportLoaders = (props: DynamicImportLoadersI) => {
  const { name = "" } = props;

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "white",
        zIndex: 99999,
      }}
    >
      <Box
        sx={{
          position: "relative",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          textAlign: "center",
        }}
      >
        <Typography sx={{ my: 1 }}>
          {`Almost done fetching ${name} ! Please hang on minute`}
        </Typography>
        <LinearProgress
          variant="indeterminate"
          sx={{
            width: "100%",
            borderRadius: 3,
            "&.MuiLinearProgress-root": { backgroundColor: "grey.0" },
            "& .MuiLinearProgress-bar": {
              backgroundColor: "primary.main",
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default DynamicImportLoaders;
