"use client";

import { useTheme } from "@mui/material";
import { useState } from "react";
import { CustomAccordionPropsI } from "./CustomAccordion.interface";

export const useCustomAccordion = (props: CustomAccordionPropsI) => {
  const {
    expanded: controlledExpanded = false,
    setExpanded: setControlledExpanded,
  } = props;

  const theme = useTheme();

  const [isHovered, setIsHovered] = useState(false);
  const [internalExpanded, setInternalExpanded] = useState(controlledExpanded);

  // Determine whether to use internal state or controlled state
  const isControlled = setControlledExpanded !== undefined;
  const currentExpanded = isControlled ? controlledExpanded : internalExpanded;

  const handleChange = (_: any, expanded: boolean) => {
    if (isControlled) {
      setControlledExpanded(expanded);
    } else {
      setInternalExpanded(expanded);
    }
  };

  return {
    currentExpanded,
    isControlled,
    setInternalExpanded,
    setIsHovered,
    theme,
    isHovered,
    handleChange,
  };
};
