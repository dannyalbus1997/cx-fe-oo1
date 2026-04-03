"use client";
import { useState, useEffect, JSX } from "react";
import {
  Box,
  Tabs,
  Tab,
  Typography,
  useMediaQuery,
  Theme,
  Grid2,
  Divider,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { styles } from "./tabs.styles";
import { CommonSearch } from "../../common-search";
import { grey } from "@mui/material/colors";

export default function VerticalTabs<T extends Record<string, any>>({
  title,
  tabsArray = [],
  data = [],
  filterKey,
  renderContent,
  index = 0,
  onChange = () => {},
  tabStyle,
  isSearch = false,
  setSearch = () => {},
}: {
  title: string;
  tabsArray: { name: string; count?: number; icon?: any }[];
  data: T[];
  filterKey: keyof T;
  renderContent: (filteredData: T[], activeTab: string) => JSX.Element;
  index?: number;
  onChange?: (value: number) => void;
  tabStyle?: any;
  isSearch?: boolean;
  setSearch?: (value: string) => void;
}): JSX.Element {
  const [value, setValue] = useState<number>(index);
  const selectedFilterValue = tabsArray[value]?.name ?? "";

  const filteredData = data.filter(
    (item) =>
      item[filterKey]?.toLowerCase() === selectedFilterValue.toLowerCase(),
  );

  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("sm"),
  );
  const tabsOrientation = isSmallScreen ? "horizontal" : "vertical";

  useEffect(() => {
    setValue(index);
  }, [index]);

  return (
    <Grid2 
      container 
      spacing={2} 
      gap={{ lg: 3, md: 2, sm: 1, xs: 1 }}
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* LEFT SIDE TABS */}
      <Grid2 
        size={{ xs: 12, sm: 5, md: 2.6 }} 
        component={motion.div}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        sx={{ ...tabStyle }}
      >
        {/* <Typography variant="body1" fontWeight={600} mb={1}>
          {title}
        </Typography> */}

        {isSearch && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          >
            <Divider sx={{ borderColor: "grey.900" }} />
            <Box my={2} />
            <CommonSearch width="100%" endAdornment={false} startAdornment />
          </motion.div>
        )}

        <Box 
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
          sx={styles.tabsWrapper} 
          mt={1}
        >
          <Tabs
            orientation={tabsOrientation}
            value={value}
            onChange={(_, newValue) => {
              setValue(newValue);
              onChange(newValue);
            }}
            // variant="scrollable"
            TabIndicatorProps={{ style: { display: "none" } }}
            sx={{
              width: "100%",
            }}
          >
            {tabsArray.map((tab, i) => (
              <Tab
                disableRipple
                key={i}
                value={i}
                classes={{ root: "tab_root", selected: "_selected" }}
                label={
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.3 + i * 0.05, 
                      ease: "easeOut" 
                    }}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      width="100%"
                      sx={{
                        gap: 1,
                      }}
                    >
                      <Box 
                        display="flex" 
                        alignItems="center" 
                        gap={1}
                        sx={{
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <Box
                          
                          sx={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: value === i
                              ? grey[700] + " !important"
                              : grey[300] + " !important",
                            flexShrink: 0,
                          }}
                        >
                          {tab.icon}
                        </Box>
                        <Typography 
                          fontSize="16px" 
                          fontWeight={400}
                          sx={{
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {tab.name.replace(/_/g, " ")}
                        </Typography>
                      </Box>

                      <motion.div
                        animate={{ 
                          opacity: value === i ? 1 : 0.4,
                          x: value === i ? 0 : -5,
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginLeft: "8px",
                        }}
                      >
                        <ChevronRightIcon fontSize="small" />
                      </motion.div>
                    </Box>
                  </motion.div>
                }
              />
            ))}
          </Tabs>
        </Box>
      </Grid2>

      {/* RIGHT SIDE CONTENT */}
      <Grid2
        size={{ sm: 7, xs: 12, md: 9.2 }}
        component={motion.div}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        sx={{
          borderRadius: "14px",
          padding: "0px 10px",
          minHeight: "10px",
          width: "100%",
          height: "100%",
          marginTop: "10px",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Box mt={1}>{renderContent(filteredData, selectedFilterValue)}</Box>
          </motion.div>
        </AnimatePresence>
      </Grid2>
    </Grid2>
  );
}
