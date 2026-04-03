import { Theme } from "@emotion/react";
import { ButtonProps, SxProps, TypographyProps } from "@mui/material";
import { ReactNode } from "react";

export interface CustomAccordionPropsI {
  title?: string | React.ReactNode;
  subTitle?: string | React.ReactNode;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  inlineHeaderRequired?: boolean;
  handleSubmit?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  buttonTitle?: string;
  showBtn?: boolean;
  disabled?: boolean;
  submitButtonProps?: ButtonProps;
  expended?: boolean;
  iconSx?: object;
  onChange?: (
    event: React.SyntheticEvent<Element, Event>,
    isExpanded: boolean,
  ) => void;
  accordionIcon?: React.ComponentType<any> | React.ReactElement;
  onHoverColor?: string;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  extraIcon?: ReactNode;
  sxParentAccordion?: SxProps<Theme>;
  sxAccordionSummary?: SxProps<Theme>;
  sxAccordionDetails?: SxProps<Theme>;
  titleVariant?: TypographyProps["variant"];
}
