import { ReactNode } from "react";

export interface ControlledAccordionsPropsI {
  children: ReactNode;
  accordionSummary?: ReactNode;
  summaryTitle?: string;
  variantType?: string;
  customStyles?: any;
  summaryRootStyles?: any;
  summaryContentStyles?: any;
  disableGutters?: boolean;
  summaryKey?: string;
  disabled?: boolean;
  hasHover?: boolean;
  onMouseEnter?: any;
  onMouseLeave?: any;
  expandIcon?: any;
  id?: any;
  onAccordionClick?: any;
  expanded?: any;
  setExpanded?: any;
}
