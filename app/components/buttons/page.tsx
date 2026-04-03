import AddIcon from "@mui/icons-material/Add";
import { Box, Typography } from "@mui/material";
import { Button } from "@root/components";

export default function ButtonsPage() {
  return (
    <Box>
      <Typography variant="h6" mb={2}>
        Buttons
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          gap: 2,
        }}
      >
        <Button variant="contained" size="large" capitalize>
          large button
        </Button>
        <Button variant="contained" size="medium" capitalize>
          Medium Button
        </Button>
        <Button variant="contained" size="small" capitalize>
          Small Button
        </Button>
        <Button
          variant="contained"
          size="large"
          capitalize
          startIcon={<AddIcon />}
        >
          Start Icon Button
        </Button>
        <Button
          variant="contained"
          size="large"
          capitalize
          endIcon={<AddIcon />}
        >
          End Icon Button
        </Button>
        <Button
          variant="contained"
          size="large"
          capitalize
          startIcon={<AddIcon />}
          endIcon={<AddIcon />}
        >
          Start and End Icon Button
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          gap: 2,
          mt: 4,
        }}
      >
        <Button variant="soft">Soft Button</Button>
        <Button variant="commonWhite">Common White Button</Button>
        <Button variant="secondary">secondary Button</Button>
        <Button variant="secondarySoft">secondary Soft Button</Button>
        <Button variant="secondaryOutlined">secondary Outlined Button</Button>
        <Button variant="error">Error Button</Button>
        <Button variant="errorSoft">Error Soft Button</Button>
        <Button variant="errorOutlined">Error Outlined Button</Button>
      </Box>
    </Box>
  );
}
