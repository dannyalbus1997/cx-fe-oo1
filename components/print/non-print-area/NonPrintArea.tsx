import { Box, BoxProps } from "@mui/material";
import { ElementType, ReactNode } from "react";

interface NonPrintAreaProps extends Omit<BoxProps, "className"> {
  children: ReactNode;
  component?: ElementType;
}

/**
 * NonPrintArea Component
 * Content wrapped in this component will be HIDDEN when printing
 * Use this for headers, sidebars, navigation, buttons etc.
 *
 * @example
 * <NonPrintArea>
 *   <Header />
 *   <Sidebar />
 *   <button>Print</button>
 * </NonPrintArea>
 */
export const NonPrintArea = ({
  children,
  component = "div",
  ...rest
}: NonPrintAreaProps) => {
  return (
    <Box className="non-print-area" component={component} {...rest}>
      {children}
    </Box>
  );
};

export default NonPrintArea;
