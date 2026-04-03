import Button from "../custom-button/CustomButton";
import { CustomLoadingButtonPropsI } from "./CustomLoadingButton.interface";

export const CustomLoadingButton = (props: CustomLoadingButtonPropsI) => {
  const {
    primary = true,
    variant = primary ? "contained" : "outlined",
    color = "primary",
    type = "button",
    className = "small",
    loading = false,
    disabled = false,
    onClick,
    customStyles,
    children,
    startIcon = null,
    fullWidth = false,
    buttonLabel = `loading button ${color}`,
  } = props;

  return (
    <Button
      aria-label={buttonLabel}
      className={className}
      variant={variant}
      type={type}
      loading={loading}
      disabled={disabled}
      color={color}
      onClick={onClick}
      sx={customStyles}
      startIcon={!!startIcon && startIcon}
      fullWidth={fullWidth}
    >
      {children}
    </Button>
  );
};

export default CustomLoadingButton;
