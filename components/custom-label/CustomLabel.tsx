import { Typography } from "@mui/material";
import { FieldError } from "react-hook-form";

interface ICustomLabel {
  label?: string | React.ReactNode;
  required?: boolean;
  error?: FieldError;
}

const CustomLabel = (props: ICustomLabel) => {
  const { label, required, error } = props;

  return (
    <Typography
      variant="textXsMedium"
      sx={{
        color: error ? "error.main" : "grayscale.700",
        fontWeight: 600,
      }}
    >
      {typeof label === "string" ? label : label}
      {required && (
        <Typography color={"error.main"} component="span">
          {" "}
          *
        </Typography>
      )}
    </Typography>
  );
};

export default CustomLabel;
