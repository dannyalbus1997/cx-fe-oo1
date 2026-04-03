"use client";
import { Typography, Box } from "@mui/material";
import { BoxLayout, CommonCard } from "@root/components";
import { ChildrenCard } from "@root/components";

export default function CardsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="textMd" sx={{ mt: 2, color: "text.secondary" }}>
        <ChildrenCard
          backgroundImageUrl=""
          title="FastRemit Ltd"
          actionBtn={true}
          navigationBar=""
        >
          <Box>demo</Box>
        </ChildrenCard>
      </Typography>
      <BoxLayout
        customStyles={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "start",
          gap: 2,
        }}
      >
        <CommonCard
          customStyles={{
            maxWidth: "450px",
            width: "100%",
            maxHeight: "230px",
            height: "100%",
          }}
        >
          <Typography variant="textMd" sx={{ mt: 2, color: "text.secondary" }}>
            default card UI
          </Typography>
        </CommonCard>
        <CommonCard
          raised={true}
          customStyles={{
            maxWidth: "450px",
            width: "100%",
            maxHeight: "230px",
            height: "100%",
            border: 1,
            borderColor: "grayscale.300",
          }}
        >
          <Typography variant="textMd" sx={{ mt: 2, color: "text.secondary" }}>
            This card UI with raised effect and border property
          </Typography>
        </CommonCard>
      </BoxLayout>
    </Box>
  );
}
