"use client";

import { useTheme } from "@mui/material";
import { useState, useMemo, useCallback } from "react";
import { NestedAccordionProps } from "./RolesPermissionAccordion.interface";
import { PermissionItem } from "./RolesPermissionAccordion.interface";

export const useNestedPermissionAccordion = (props: NestedAccordionProps) => {
  const {
    permissionItem,
    depth,
    parentValues,
    parentHandleCheckboxChange,
    parentFlattenPermissions,
    sxParentAccordion,
    values: controlledValues,
    expanded: controlledExpanded,
    setExpanded: setControlledExpanded,
    onChange,
  } = props;

  const theme = useTheme();
  const values = controlledValues ?? parentValues;

  // Resolve theme color for nested accordions - use gray.50 from theme
  const headerBgColor = useMemo(() => {
    return (
      (theme.palette as any).gray?.[50] ||
      (theme.palette as any).grey?.[50] ||
      "#F7F7F7"
    );
  }, [theme]);

  const headerBorderRadius = useMemo(() => {
    return (sxParentAccordion as any)?.borderRadius;
  }, [sxParentAccordion]);

  const hasChildren =
    permissionItem.children && permissionItem.children.length > 0;
  const directValue = values[permissionItem.value] === true;

  // Calculate checkbox state for this item
  const { isChecked, someChildrenChecked } = useMemo(() => {
    let checked = directValue;
    let someChecked = false;

    if (hasChildren) {
      const allChildValues = parentFlattenPermissions(permissionItem.children!);
      const checkedChildrenCount = allChildValues.filter(
        (val) => values[val] === true,
      ).length;
      const totalChildren = allChildValues.length;

      // Priority 1: If parent is directly checked, show as checked
      if (directValue) {
        checked = true;
        someChecked = false;
      }
      // Priority 2: If all children are checked, parent should be checked
      else if (checkedChildrenCount === totalChildren && totalChildren > 0) {
        checked = true;
        someChecked = false;
      }
      // Priority 3: If some (but not all) children are checked, show indeterminate
      else if (checkedChildrenCount > 0) {
        checked = false;
        someChecked = true;
      }
      // Priority 4: No children checked
      else {
        checked = false;
        someChecked = false;
      }
    }

    return { isChecked: checked, someChildrenChecked: someChecked };
  }, [
    hasChildren,
    directValue,
    permissionItem,
    parentFlattenPermissions,
    values,
  ]);

  // Expansion state management
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isControlled = setControlledExpanded !== undefined;
  const currentExpanded = isControlled
    ? (controlledExpanded ?? false)
    : internalExpanded;

  const handleChange = useCallback(
    (_: any, expanded: boolean) => {
      if (isControlled && setControlledExpanded) {
        setControlledExpanded(expanded);
      } else {
        setInternalExpanded(expanded);
      }
      onChange?.(_, expanded);
    },
    [isControlled, setControlledExpanded, onChange],
  );

  const [isHovered, setIsHovered] = useState(false);

  return {
    values,
    headerBgColor,
    headerBorderRadius,
    hasChildren,
    isChecked,
    someChildrenChecked,
    currentExpanded,
    isHovered,
    setIsHovered,
    handleChange,
  };
};
