import React, { ReactNode } from "react";
import { Button, ButtonProps } from "@mui/material";
import { CustomTypography, StackLayout } from "@root/components";

interface EmptyStateCardProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  buttonProps?: ButtonProps;
  customStyles?: any;
}

function EmptyStateCard({
  icon,
  title,
  subtitle,
  buttonText,
  onButtonClick,
  buttonProps,
  customStyles,
}: EmptyStateCardProps) {
  return (
    <StackLayout
      justifyContent="center"
      alignItems="center"
      spacing={1}
      customStyles={{
        border: "1px solid",
        borderColor: "grayscale.300",
        borderRadius: "14px",
        padding: "114px",
        ...customStyles,
      }}
    >
      {icon && <div>{icon}</div>}
      <CustomTypography variant="textLgMedium" color="grayscale.900">
        {title}
      </CustomTypography>
      {subtitle && (
        <CustomTypography variant="textSm" color="grayscale.400">
          {subtitle}
        </CustomTypography>
      )}
      {buttonText && (
        <Button
          variant="contained"
          size="medium"
          onClick={onButtonClick}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </StackLayout>
  );
}

export default EmptyStateCard;

