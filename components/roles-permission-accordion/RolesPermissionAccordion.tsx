"use client";
import React from "react";
import {
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Typography,
  Accordion,
  Box,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { CheckboxIcon, PlusIcon } from "../icons";
import {
  RolesPermissionAccordionPropsI,
  NestedAccordionProps,
} from "./RolesPermissionAccordion.interface";
import { rolesPermissionAccordionStyles } from "./RolesPermissionAccordion.styles";
import { useRolesPermissionAccordion } from "./useRolesPermissionAccordion";
import { useNestedPermissionAccordion } from "./useNestedPermissionAccordion";
import MinusAccordionIcon from "../icons/MinusAccordionIcon";

const NestedPermissionAccordion: React.FC<NestedAccordionProps> = ({
  permissionItem,
  depth,
  parentValues,
  parentHandleCheckboxChange,
  parentFlattenPermissions,
  checkboxItemsSpacing = 2,
  maxDepth = 5,
  sxParentAccordion,
  sxAccordionSummary,
  sxAccordionDetails,
  titleVariant,
  disabled,
  values: controlledValues,
  onValuesChange,
  expanded: controlledExpanded,
  setExpanded: setControlledExpanded,
  onChange,
  ...rest
}) => {
  const {
    values,
    headerBgColor,
    headerBorderRadius,
    hasChildren,
    isChecked,
    someChildrenChecked,
    currentExpanded,
    setIsHovered,
    handleChange,
  } = useNestedPermissionAccordion({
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
    checkboxItemsSpacing,
    maxDepth,
    sxAccordionSummary,
    sxAccordionDetails,
    titleVariant,
    disabled,
    onValuesChange,
    ...rest,
  });

  const expandIconElement = currentExpanded ? (
    <Box sx={rolesPermissionAccordionStyles.expandIconWrapper}>
      <MinusAccordionIcon
        sx={rolesPermissionAccordionStyles.expandIcon}
        fill="grayscale.900"
      />
    </Box>
  ) : (
    <Box sx={rolesPermissionAccordionStyles.expandIconWrapper}>
      <PlusIcon
        sx={rolesPermissionAccordionStyles.expandIcon}
        fill="grayscale.900"
      />
    </Box>
  );

  const renderChildren = (): React.ReactNode => {
    if (!hasChildren || depth + 1 > maxDepth) return null;

    return (
      <Box
        sx={rolesPermissionAccordionStyles.checkboxItemsContainer(
          checkboxItemsSpacing,
        )}
      >
        {permissionItem.children!.map((childItem) => {
          const childHasChildren =
            childItem.children && childItem.children.length > 0;
          if (childHasChildren) {
            return (
              <NestedPermissionAccordion
                key={childItem.value}
                permissionItem={childItem}
                depth={depth + 1}
                parentValues={values}
                parentHandleCheckboxChange={parentHandleCheckboxChange}
                parentFlattenPermissions={parentFlattenPermissions}
                checkboxItemsSpacing={checkboxItemsSpacing}
                maxDepth={maxDepth}
                sxParentAccordion={sxParentAccordion}
                sxAccordionSummary={sxAccordionSummary}
                sxAccordionDetails={sxAccordionDetails}
                titleVariant={titleVariant}
                disabled={disabled}
                values={controlledValues}
                onValuesChange={onValuesChange}
                expanded={controlledExpanded}
                setExpanded={setControlledExpanded}
                onChange={onChange}
                {...rest}
              />
            );
          }
          const childDirectValue = values[childItem.value] === true;
          return (
            <Box
              key={childItem.value}
              sx={rolesPermissionAccordionStyles.checkboxItemWrapper(depth + 1)}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={childDirectValue}
                    onChange={(e) =>
                      parentHandleCheckboxChange(
                        childItem.value,
                        e.target.checked,
                        childItem,
                      )
                    }
                    icon={
                      <Box sx={rolesPermissionAccordionStyles.checkboxIcon} />
                    }
                    checkedIcon={
                      <CheckboxIcon
                        width="16px"
                        height="16px"
                        fill="tertiary.800"
                        stroke="white"
                      />
                    }
                    sx={rolesPermissionAccordionStyles.checkbox}
                  />
                }
                label={
                  <Typography
                    variant="textSm"
                    sx={rolesPermissionAccordionStyles.labelTypography}
                  >
                    {childItem.label}
                  </Typography>
                }
                sx={rolesPermissionAccordionStyles.formControlLabel}
              />
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Accordion
      disabled={disabled}
      expanded={currentExpanded}
      disableGutters
      onChange={handleChange}
      sx={rolesPermissionAccordionStyles.accordionParent({
        sxParentAccordion,
        depth,
      })}
      {...rest}
    >
      <AccordionSummary
        sx={rolesPermissionAccordionStyles.accordionSummary({
          sxAccordionSummary,
          headerBgColor,
          headerBorderRadius,
        })}
        aria-controls={`panel-${permissionItem.value}-content`}
        id={`panel-${permissionItem.value}-header`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        expandIcon={
          <Box sx={rolesPermissionAccordionStyles.expandIconPlaceholder} />
        }
        component="div"
      >
        <Box sx={rolesPermissionAccordionStyles.headerContainer}>
          <Box sx={rolesPermissionAccordionStyles.titleContainer}>
            <IconButton
              component="div"
              sx={rolesPermissionAccordionStyles.expandIconButton}
              onClick={(e) => {
                e.stopPropagation();
                handleChange(null as any, !currentExpanded);
              }}
            >
              {expandIconElement}
            </IconButton>
            <Typography variant={titleVariant || "textMd"}>
              {permissionItem.label}
            </Typography>
          </Box>
          <Box sx={rolesPermissionAccordionStyles.checkboxContainer}>
            <Checkbox
              checked={isChecked}
              indeterminate={someChildrenChecked}
              onChange={(e) => {
                e.stopPropagation();
                parentHandleCheckboxChange(
                  permissionItem.value,
                  e.target.checked,
                  permissionItem,
                );
              }}
              onClick={(e) => e.stopPropagation()}
              icon={<Box sx={rolesPermissionAccordionStyles.checkboxIcon} />}
              checkedIcon={
                <CheckboxIcon
                  width="16px"
                  height="16px"
                  fill="tertiary.800"
                  stroke="white"
                />
              }
              indeterminateIcon={
                <Box sx={rolesPermissionAccordionStyles.checkboxCheckedIcon}>
                  <Box
                    sx={
                      rolesPermissionAccordionStyles.checkboxIndeterminateIcon
                    }
                  />
                </Box>
              }
              sx={rolesPermissionAccordionStyles.checkbox}
            />
          </Box>
        </Box>
      </AccordionSummary>
      <AccordionDetails
        sx={rolesPermissionAccordionStyles.accordionDetails({
          sxAccordionDetails,
          hasChildren,
        })}
      >
        {renderChildren()}
      </AccordionDetails>
    </Accordion>
  );
};

const RolesPermissionAccordion: React.FC<RolesPermissionAccordionPropsI> = (
  props: RolesPermissionAccordionPropsI,
) => {
  const {
    title,
    permissions,
    checkboxItemsSpacing = 2,
    maxDepth = 5,
    sxParentAccordion,
    sxAccordionSummary,
    sxAccordionDetails,
    titleVariant,
    disabled,
    values: controlledValues,
    onValuesChange,
    expanded: controlledExpanded,
    setExpanded: setControlledExpanded,
    onChange,
    ...rest
  } = props;

  // Extract backgroundColor and borderRadius from sxParentAccordion to apply only to header
  const headerBgColor =
    (sxParentAccordion as any)?.backgroundColor ||
    (sxParentAccordion as any)?.bgcolor;
  const headerBorderRadius = (sxParentAccordion as any)?.borderRadius;

  const {
    currentExpanded,
    setIsHovered,
    handleChange,
    values,
    allChecked,
    someChecked,
    handleCheckboxChange,
    handleHeaderCheckboxChange,
    flattenPermissions,
  } = useRolesPermissionAccordion(props);

  // Check if any permission has children
  const hasAnyChildren = permissions.some(
    (item) => item.children && item.children.length > 0,
  );

  // Render permission items - either as nested accordions or simple checkboxes
  const renderPermissionItems = (): React.ReactNode => {
    return permissions.map((item) => {
      const hasChildren = item.children && item.children.length > 0;

      // If item has children, render nested accordion
      if (hasChildren) {
        return (
          <NestedPermissionAccordion
            key={item.value}
            permissionItem={item}
            depth={0}
            parentValues={values}
            parentHandleCheckboxChange={handleCheckboxChange}
            parentFlattenPermissions={flattenPermissions}
            checkboxItemsSpacing={checkboxItemsSpacing}
            maxDepth={maxDepth}
            sxParentAccordion={sxParentAccordion}
            sxAccordionSummary={sxAccordionSummary}
            sxAccordionDetails={sxAccordionDetails}
            titleVariant={titleVariant}
            disabled={disabled}
            values={controlledValues}
            onValuesChange={onValuesChange}
            expanded={controlledExpanded}
            setExpanded={setControlledExpanded}
            onChange={onChange}
            {...rest}
          />
        );
      }

      // If item has no children, render simple checkbox
      const directValue = values[item.value] === true;
      return (
        <Box
          key={item.value}
          sx={rolesPermissionAccordionStyles.checkboxItemWrapper(0)}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={directValue}
                onChange={(e) =>
                  handleCheckboxChange(item.value, e.target.checked, item)
                }
                icon={<Box sx={rolesPermissionAccordionStyles.checkboxIcon} />}
                checkedIcon={
                  <CheckboxIcon
                    width="16px"
                    height="16px"
                    fill="tertiary.800"
                    stroke="white"
                  />
                }
                sx={rolesPermissionAccordionStyles.checkbox}
              />
            }
            label={
              <Typography
                variant="textSm"
                sx={rolesPermissionAccordionStyles.labelTypography}
              >
                {item.label}
              </Typography>
            }
            sx={rolesPermissionAccordionStyles.formControlLabel}
          />
        </Box>
      );
    });
  };

  const expandIconElement = currentExpanded ? (
    <Box sx={rolesPermissionAccordionStyles.expandIconWrapper}>
      <MinusAccordionIcon
        sx={rolesPermissionAccordionStyles.expandIcon}
        fill="grayscale.900"
      />
    </Box>
  ) : (
    <Box sx={rolesPermissionAccordionStyles.expandIconWrapper}>
      <PlusIcon
        sx={rolesPermissionAccordionStyles.expandIcon}
        fill="grayscale.900"
      />
    </Box>
  );

  return (
    <Accordion
      disabled={disabled}
      expanded={currentExpanded}
      disableGutters
      onChange={handleChange}
      sx={rolesPermissionAccordionStyles.accordionParent({
        sxParentAccordion,
      })}
      {...rest}
    >
      <AccordionSummary
        sx={rolesPermissionAccordionStyles.accordionSummary({
          sxAccordionSummary,
          headerBgColor,
          headerBorderRadius,
        })}
        aria-controls="panel1d-content"
        id="panel1d-header"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        expandIcon={
          <Box sx={rolesPermissionAccordionStyles.expandIconPlaceholder} />
        }
        component="div"
      >
        <Box sx={rolesPermissionAccordionStyles.headerContainer}>
          <Box sx={rolesPermissionAccordionStyles.titleContainer}>
            <IconButton
              component="div"
              sx={rolesPermissionAccordionStyles.expandIconButton}
              onClick={(e) => {
                e.stopPropagation();
                handleChange(null as any, !currentExpanded);
              }}
            >
              {expandIconElement}
            </IconButton>
            <Typography variant={titleVariant || "textMd"} color="primary.dark">
              {title}
            </Typography>
          </Box>
          <Box sx={rolesPermissionAccordionStyles.checkboxContainer}>
            <Checkbox
              checked={allChecked}
              indeterminate={someChecked}
              onChange={(e) => handleHeaderCheckboxChange(e.target.checked)}
              onClick={(e) => e.stopPropagation()}
              icon={<Box sx={rolesPermissionAccordionStyles.checkboxIcon} />}
              checkedIcon={
                <CheckboxIcon
                  width="16px"
                  height="16px"
                  fill="tertiary.800"
                  stroke="white"
                />
              }
              indeterminateIcon={
                <Box sx={rolesPermissionAccordionStyles.checkboxCheckedIcon}>
                  <Box
                    sx={
                      rolesPermissionAccordionStyles.checkboxIndeterminateIcon
                    }
                  />
                </Box>
              }
              sx={rolesPermissionAccordionStyles.checkbox}
            />
          </Box>
        </Box>
      </AccordionSummary>
      <AccordionDetails
        sx={rolesPermissionAccordionStyles.accordionDetails({
          sxAccordionDetails,
          hasChildren: hasAnyChildren,
        })}
      >
        <Box
          sx={rolesPermissionAccordionStyles.checkboxItemsContainer(
            checkboxItemsSpacing,
          )}
        >
          {renderPermissionItems()}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

export default RolesPermissionAccordion;
