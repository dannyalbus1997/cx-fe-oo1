"use client";
import React, { useState, Children, useEffect, JSX } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { styles } from "./tabs.styles";

interface Props {
  tabsArray?: string[] | { name: string; icon?: any }[];
  iconPosition?: "start" | "end";
  permissionsArray?: any[];
  children?: React.ReactNode;
  index?: number | null;
  onChange?: (newValue: number) => void;
}

export default function HorizontalTabs({
  tabsArray = [],
  iconPosition = "start",
  children,
  index,
  onChange = () => {
    ("");
  },
}: Props): JSX.Element {
  const tabChildren = Children.toArray(children);
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    index && setValue(index);
  }, [index]);

  return (
    <Box>
      <Box className="tab_wrapper" sx={styles.tabsWrapper}>
        <Tabs
          classes={{ root: "_root", indicator: "_indicator" }}
          value={value}
          onChange={(_, newValue) => {
            setValue(newValue);
            onChange(newValue);
          }}
          variant="scrollable"
        >
          {tabsArray.map((tab, index) => (
            <Tab
              disableRipple
              classes={{ root: "tab_root", selected: "_selected" }}
              key={index}
              label={typeof tab === "string" ? tab : tab?.name}
              value={index}
              icon={typeof tab === "object" ? tab?.icon : null}
              iconPosition={iconPosition}
            />
          ))}
        </Tabs>
      </Box>
      {tabChildren[value]}
    </Box>
  );
}
