import { Box, Grid2, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { INFO_MONTH_CARD_DATA } from "./InfoMonthCardData";

const InfoMonthCard = () => {
  return (
    <Box>
      <Grid2 container spacing={2} height="100%" sx={{ flex: 1 }}>
        {INFO_MONTH_CARD_DATA.map((item, index) => (
          <Grid2 size={{ xs: 12, md: 6, xl: 3 }} key={item.id}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.1, 
                ease: "easeOut" 
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: {
                  duration: 0.5,
                  ease: "easeOut",
                },
              }}
              sx={{
                display: "flex",
                gap: 1,
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: { xs: "flex-start", sm: "space-between" },
                flexDirection: { xs: "column", sm: "row" },
                py: 2.5,
                px: 1.5,
                borderRadius: 2,
                height: "100%",
                bgcolor: "background.paper",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                cursor: "pointer",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: "0 8px 30px rgba(0, 0, 0, 0.15)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    backgroundColor: item.iconBgColor,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={item.icon.src}
                    sx={{ width: 32, height: 32 }}
                  />
                </Box>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
                >
                  <Typography variant="textSmMedium" color="grayscale.400">
                    {item.title}
                  </Typography>
                  <Typography variant="textLgBold" color="grayscale.800">
                    {item.count}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: { xs: "flex-start", sm: "flex-end" },
                  mt: { xs: 1, sm: 0 },
                }}
              >
                <Typography
                  variant="textMdMedium"
                  sx={{ color: item.changeColor }}
                >
                  {item.change}
                </Typography>
                <Typography variant="textXsMedium" sx={{ color: "#A1A1A1" }}>
                  {item.changeType}
                </Typography>
              </Box>
            </Box>
          </Grid2>
        ))}
      </Grid2>
    </Box>
  );
};

export default InfoMonthCard;
