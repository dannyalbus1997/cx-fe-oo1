"use client";
import { motion } from "framer-motion";
import { CustomChart } from "@root/components/charts/Chart";
import { casesChartOptions, casesChartSeries } from "./cases-chart-data";
import { BoxLayout } from "@root/components";

export default function CasesChart() {
  return (
    <BoxLayout
      customStyles={{ flex: 1, height: "100%" }}>
      <BoxLayout
        customStyles={{
          p: 2.5,
          borderRadius: 2,
          bgcolor: "common.white",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
          height: "100%",
          minHeight: 320,
        }}
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        whileHover={{
          scale: 1.01,
          transition: { duration: 0.3, ease: "easeOut" },
        }}
      >
        <BoxLayout
          customStyles={{
            overflowX: { xs: "auto", md: "hidden" },
            overflowY: "hidden",
            "&::-webkit-scrollbar": { height: "4px" },
            "&::-webkit-scrollbar-track": { backgroundColor: "transparent" },
            "&::-webkit-scrollbar-thumb": { backgroundColor: "grayscale.300", borderRadius: "4px" },
          }}
        >
          <BoxLayout
            customStyles={{ minWidth: { xs: 400, sm: 500 } }}>
            <CustomChart
              options={casesChartOptions}
              series={casesChartSeries}
              type="area"
              height={280}
              isThemeColors={false}
            />
          </BoxLayout>
        </BoxLayout>
      </BoxLayout>
    </BoxLayout>
  );
}
