"use client";
import React from "react";
import {
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Typography,
  Accordion,
  Button,
  Box,
} from "@mui/material";
import { MinusIcon } from "../icons";
import { CustomAccordionPropsI } from "./CustomAccordion.interface";
import { customAccordionStyles } from "./CustomAccordion.styles";
import { useCustomAccordion } from "./useCustomAccordion";
import AddIcon from "@mui/icons-material/Add";

const CustomAccordion: React.FC<CustomAccordionPropsI> = (
  props: CustomAccordionPropsI,
) => {
  const {
    expanded: controlledExpanded = false,
    setExpanded: setControlledExpanded,
    inlineHeaderRequired,
    sxAccordionSummary,
    sxAccordionDetails,
    submitButtonProps,
    sxParentAccordion,
    accordionIcon,
    onHoverColor,
    handleSubmit,
    titleVariant,
    buttonTitle,
    extraIcon,
    subTitle,
    children,
    disabled,
    showBtn,
    iconSx,
    title,
    sx,
    ...rest
  } = props;

  const { currentExpanded, setIsHovered, isHovered, handleChange } =
    useCustomAccordion(props);

  const expandIconElement = accordionIcon ? (
    React.isValidElement(accordionIcon) ? (
      accordionIcon
    ) : (
      React.createElement(accordionIcon as React.ComponentType<any>, {
        sx: { fontSize: "2.5rem", ...iconSx },
        fill: isHovered ? onHoverColor : "grayscale.500",
      })
    )
  ) : currentExpanded ? (
    <MinusIcon sx={{ fontSize: "2.5rem", ...iconSx }} fill="grayscale.500" />
  ) : (
    <AddIcon sx={{ fontSize: "2.5rem", ...iconSx, color: "grayscale.500" }} />
  );

  return (
    <Accordion
      disabled={disabled}
      expanded={currentExpanded}
      disableGutters
      defaultExpanded={controlledExpanded}
      onChange={handleChange}
      sx={customAccordionStyles.accordionParent({
        sxParentAccordion,
        inlineHeaderRequired,
      })}
      {...rest}
    >
      <AccordionSummary
        sx={customAccordionStyles.accordionSummary({ sx, sxAccordionSummary })}
        aria-controls="panel1d-content"
        id="panel1d-header"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        expandIcon={
          <IconButton component="div" sx={{ p: 0, ...iconSx }}>
            {expandIconElement}
          </IconButton>
        }
        component="div"
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant={titleVariant || "textMd"}>{title}</Typography>
          {extraIcon && (
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {extraIcon}
            </Box>
          )}
        </Box>

        {showBtn && (
          <Button onClick={handleSubmit} {...submitButtonProps}>
            {buttonTitle}
          </Button>
        )}
        {subTitle}
      </AccordionSummary>
      <AccordionDetails
        sx={customAccordionStyles.accordionDetails({ sx, sxAccordionDetails })}
      >
        {children}
      </AccordionDetails>
    </Accordion>
  );
};

export default CustomAccordion;
