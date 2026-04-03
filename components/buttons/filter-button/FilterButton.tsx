import FilterLinesIcon from "@root/components/icons/FilterLinesIcon";
import Button from "../custom-button/CustomButton";
import { ButtonProps } from "@mui/material";

export const FilterButton = (props: ButtonProps) => {
  const {
    children = "Filter",
    variant = "contained",
    startIcon = <FilterLinesIcon />,
    ...others
  } = props;

  return (
    <Button variant={variant} startIcon={startIcon} {...others}>
      {children}
    </Button>
  );
};

export default FilterButton;
