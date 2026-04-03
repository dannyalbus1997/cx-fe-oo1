import { Theme } from "@emotion/react";
import { SxProps, TypographyProps } from "@mui/material";

export interface PermissionItem {
  label: string;
  value: string;
  children?: PermissionItem[];
}

export interface RolesPermissionAccordionPropsI {
  title: string | React.ReactNode;
  permissions: PermissionItem[];
  values?: Record<string, boolean>;
  onValuesChange?: (values: Record<string, boolean>) => void;
  maxDepth?: number;
  checkboxItemsSpacing?: number;
  sxParentAccordion?: SxProps<Theme>;
  sxAccordionSummary?: SxProps<Theme>;
  sxAccordionDetails?: SxProps<Theme>;
  titleVariant?: TypographyProps["variant"];
  disabled?: boolean;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  onChange?: (
    event: React.SyntheticEvent<Element, Event>,
    isExpanded: boolean,
  ) => void;
}

export interface NestedAccordionProps extends Omit<
  RolesPermissionAccordionPropsI,
  "title" | "permissions"
> {
  permissionItem: PermissionItem;
  depth: number;
  parentValues: Record<string, boolean>;
  parentHandleCheckboxChange: (
    value: string,
    checked: boolean,
    item?: PermissionItem,
  ) => void;
  parentFlattenPermissions: (
    items: PermissionItem[],
    depth?: number,
  ) => string[];
}
