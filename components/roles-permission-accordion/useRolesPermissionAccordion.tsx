"use client";

import { useTheme } from "@mui/material";
import { useState, useMemo, useEffect, useCallback } from "react";
import { RolesPermissionAccordionPropsI } from "./RolesPermissionAccordion.interface";
import { PermissionItem } from "./RolesPermissionAccordion.interface";

export const useRolesPermissionAccordion = (
  props: RolesPermissionAccordionPropsI,
) => {
  const {
    expanded: controlledExpanded = false,
    setExpanded: setControlledExpanded,
    permissions,
    values: controlledValues,
    onValuesChange,
    maxDepth = 5,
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
    props.onChange?.(_, expanded);
  };

  // Flatten all permission values recursively
  const flattenPermissions = useCallback(
    (items: PermissionItem[], depth = 0): string[] => {
      if (depth > maxDepth) return [];
      const result: string[] = [];
      items.forEach((item) => {
        result.push(item.value);
        if (item.children && item.children.length > 0) {
          result.push(...flattenPermissions(item.children, depth + 1));
        }
      });
      return result;
    },
    [maxDepth],
  );

  // Initialize internal state for checkbox values
  const allPermissionValues = useMemo(
    () => flattenPermissions(permissions),
    [permissions, flattenPermissions],
  );

  const [internalValues, setInternalValues] = useState<Record<string, boolean>>(
    () => {
      if (controlledValues) return controlledValues;
      return allPermissionValues.reduce(
        (acc, value) => {
          acc[value] = false;
          return acc;
        },
        {} as Record<string, boolean>,
      );
    },
  );

  // Sync internal state when controlled values change
  useEffect(() => {
    if (controlledValues !== undefined) {
      setInternalValues(controlledValues);
    }
  }, [controlledValues]);

  const values = controlledValues ?? internalValues;

  // Check if all permissions are selected (including nested)
  const allChecked = useMemo(() => {
    if (allPermissionValues.length === 0) return false;
    return allPermissionValues.every((value) => values[value] === true);
  }, [allPermissionValues, values]);

  // Check if some (but not all) permissions are selected
  const someChecked = useMemo(() => {
    const checkedCount = allPermissionValues.filter(
      (value) => values[value] === true,
    ).length;
    return checkedCount > 0 && checkedCount < allPermissionValues.length;
  }, [allPermissionValues, values]);

  // Recursively update all children
  const updateChildren = useCallback(
    (
      item: PermissionItem,
      checked: boolean,
      newValues: Record<string, boolean>,
      depth = 0,
    ) => {
      if (depth > maxDepth) return;
      newValues[item.value] = checked;
      if (item.children && item.children.length > 0) {
        item.children.forEach((child) => {
          updateChildren(child, checked, newValues, depth + 1);
        });
      }
    },
    [maxDepth],
  );

  // Find and update all parent ancestors of a value
  const updateParentAncestors = useCallback(
    (
      items: PermissionItem[],
      targetValue: string,
      newValues: Record<string, boolean>,
      depth = 0,
    ): void => {
      if (depth > maxDepth) return;

      for (const item of items) {
        if (item.children) {
          const childValues = flattenPermissions(item.children);

          // Check if targetValue is a child (direct or nested) of this item
          if (childValues.includes(targetValue)) {
            // Update this parent based on all its children
            const allChildrenChecked = childValues.every(
              (childValue) => newValues[childValue] === true,
            );
            newValues[item.value] = allChildrenChecked;

            // Recursively update this item's ancestors
            updateParentAncestors(permissions, item.value, newValues, 0);
            return;
          }

          // Recursively check children
          updateParentAncestors(
            item.children,
            targetValue,
            newValues,
            depth + 1,
          );
        }
      }
    },
    [permissions, maxDepth, flattenPermissions],
  );

  // Handle checkbox change
  const handleCheckboxChange = useCallback(
    (value: string, checked: boolean, item?: PermissionItem) => {
      // Start with a fresh copy of current values
      const newValues = { ...values };

      if (item) {
        // Step 1: Update the item itself and all its children
        updateChildren(item, checked, newValues);

        // Step 2: Update all parent ancestors based on their children's states
        updateParentAncestors(permissions, value, newValues);
      } else {
        // Fallback: just update the value directly
        newValues[value] = checked;
        // Also update ancestors
        updateParentAncestors(permissions, value, newValues);
      }

      // Update state
      if (!controlledValues) {
        setInternalValues(newValues);
      }

      onValuesChange?.(newValues);
    },
    [
      values,
      controlledValues,
      permissions,
      maxDepth,
      flattenPermissions,
      onValuesChange,
      updateChildren,
      updateParentAncestors,
    ],
  );

  // Handle header checkbox change (toggle all)
  const handleHeaderCheckboxChange = useCallback(
    (checked: boolean) => {
      const newValues = allPermissionValues.reduce(
        (acc, value) => {
          acc[value] = checked;
          return acc;
        },
        {} as Record<string, boolean>,
      );

      if (!controlledValues) {
        setInternalValues(newValues);
      }

      onValuesChange?.(newValues);
    },
    [allPermissionValues, controlledValues, onValuesChange],
  );

  return {
    currentExpanded,
    isControlled,
    setInternalExpanded,
    setIsHovered,
    theme,
    isHovered,
    handleChange,
    // Checkbox logic
    values,
    allChecked,
    someChecked,
    handleCheckboxChange,
    handleHeaderCheckboxChange,
    flattenPermissions,
  };
};
