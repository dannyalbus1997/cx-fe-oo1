"use client";

import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { ControlledAccordionsPropsI } from "./ControlledAccordion.interface";
import { ACCORDION_VARIANTS } from "@shared/utils";
import { useControlledAccordion } from "./useControlledAccordion";
import { CustomTypography } from "../../custom-typography";
import { expandIcons } from "../Accordion.data";

export const ControlledAccordion = (props: ControlledAccordionsPropsI) => {
  const {
    accordionSummary,
    children,
    summaryTitle,
    variantType = ACCORDION_VARIANTS?.SECONDARY,
    disableGutters = true,
    disabled,
    hasHover = false,
    onMouseEnter,
    onMouseLeave,
    expandIcon,
    id,
    expanded,
  } = props;

  const { handleChange, controllerdAccordionStyle } =
    useControlledAccordion(props);

  const mappedExpandIcon = expandIcon ?? expandIcons?.[variantType];

  return (
    <Accordion
      disabled={disabled}
      disableGutters={disableGutters}
      expanded={expanded === id}
      data-id={id}
      onChange={handleChange}
      sx={controllerdAccordionStyle}
    >
      <AccordionSummary
        data-id={id}
        expandIcon={mappedExpandIcon}
        aria-controls={id}
        id={id}
        {...(hasHover
          ? {
              onMouseEnter,
              onMouseLeave,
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

export default ControlledAccordion;
