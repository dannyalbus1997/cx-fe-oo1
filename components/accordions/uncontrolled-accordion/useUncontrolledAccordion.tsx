"use client";

import { useMemo } from "react";
import { uncontrollerdAccordionStyles } from "./UncontrolledAccordion.styles";
import { accordionStyles } from "../Accordion.data";
import { ACCORDION_VARIANTS } from "@shared/utils";

export const useUncontrolledAccordion = (props: any) => {
  const {
    summaryRootStyles,
    summaryContentStyles,
    customStyles,
    variantType = ACCORDION_VARIANTS?.SECONDARY,
  } = props;

  const accordionVariantStyles = accordionStyles?.[variantType as any];

  const uncontrolledAccordionStyle = useMemo(
    () =>
      uncontrollerdAccordionStyles?.({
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
    uncontrolledAccordionStyle,
  };
};
