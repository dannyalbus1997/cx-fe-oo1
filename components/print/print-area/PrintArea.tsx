import { Box, BoxProps } from "@mui/material";
import { ElementType, ReactNode } from "react";

interface PrintAreaProps extends Omit<BoxProps, "className"> {
  children: ReactNode;
  component?: ElementType;
}

/**
 * PrintArea Component
 * Content wrapped in this component will be VISIBLE when printing
 * and will take full width of the page
 *
 * @example
 * <PrintArea>
 *   <h1>Invoice #123</h1>
 *   <p>This content will be printed</p>
 * </PrintArea>
 */
export const PrintArea = ({
  children,
  component = "div",
  ...rest
}: PrintAreaProps) => {
  return (
    <Box className="print-area" component={component} {...rest}>
      {children}
    </Box>
  );
};

export default PrintArea;
