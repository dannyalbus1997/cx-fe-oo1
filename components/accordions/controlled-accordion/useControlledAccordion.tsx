"use client";

import { useMemo } from "react";
import { controllerdAccordionStyles } from "./ControlledAccordion.styles";
import { ControlledAccordionsPropsI } from "./ControlledAccordion.interface";
import { ACCORDION_VARIANTS } from "@shared/utils";
import { accordionStyles } from "../Accordion.data";

export const useControlledAccordion = (props: ControlledAccordionsPropsI) => {
  const {
    setExpanded,
    onAccordionClick,
    summaryRootStyles,
    summaryContentStyles,
    customStyles,
    variantType = ACCORDION_VARIANTS?.SECONDARY,
  } = props;

  const accordionVariantStyles = accordionStyles?.[variantType as any];

  const handleChange = (e: any, newExpanded: boolean) => {
    const id = e?.currentTarget?.dataset?.id;
    if (onAccordionClick) {
      onAccordionClick({
        e,
        setExpanded,
        newExpanded,
        id,
      });
      return;
    }
    setExpanded?.(newExpanded ? id : "");
  };

  const controllerdAccordionStyle = useMemo(
    () =>
      controllerdAccordionStyles?.({
        accordionVariantStyles,
        summaryRootStyles,
        summaryContentStyles,
        customStyles,
      }),
    [
      accordionVariantStyles,
      summaryRootStyles,
      summaryContentStyles,
      customStyles,
    ],
  );

  return {
    setExpanded,
    handleChange,
    controllerdAccordionStyle,
  };
};
