"use client";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import { UncontrolledAccordionsPropsI } from "./UncontrolledAccordion.interface";
import { ACCORDION_VARIANTS } from "@shared/utils";
import { accordionStyles, expandIcons } from "../Accordion.data";
import { useUncontrolledAccordion } from "./useUncontrolledAccordion";
import { CustomTypography } from "../../custom-typography";

export const UncontrolledAccordion = (props: UncontrolledAccordionsPropsI) => {
  const {
    accordionSummary,
    children,
    summaryTitle,
    variantType = ACCORDION_VARIANTS?.SECONDARY,
    disableGutters = true,
    summaryKey = summaryTitle,
    disabled,
    hasHover = false,
    onMouseEnter,
    onMouseLeave,
    expandIcon,
  } = props;

  const { uncontrolledAccordionStyle } = useUncontrolledAccordion(props);

  const mappedExpandIcon = expandIcon ?? expandIcons?.[variantType];

  return (
    <Accordion
      disabled={disabled}
      disableGutters={disableGutters}
      sx={uncontrolledAccordionStyle}
    >
      <AccordionSummary
        expandIcon={mappedExpandIcon}
        aria-controls={`${summaryKey}-content`}
        id={`${summaryKey}-header`}
        {...(hasHover
          ? {
              onMouseEnter: () => onMouseEnter?.(summaryKey),
              onMouseLeave: () => onMouseLeave?.(null),
            }
          : {})}
      >
        {accordionSummary}
        {summaryTitle && <CustomTypography>{summaryTitle}</CustomTypography>}
      </AccordionSummary>
      <AccordionDetails>{children}</AccordionDetails>
    </Accordion>
  );
};

export default UncontrolledAccordion;
