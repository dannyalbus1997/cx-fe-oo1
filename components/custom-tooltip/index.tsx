import { Box, Tooltip, TooltipProps } from "@mui/material";

interface CustomTooltipProps extends TooltipProps {
  isCapital?: boolean;
  tooltipBgColor?: string;
  tooltipTextColor?: string;
}
export const CustomTooltip = (props: CustomTooltipProps) => {
  const {
    title = "",
    children,
    placement = "right",
    isCapital,
    tooltipBgColor = "grayscale.300",
    tooltipTextColor = "grayscale.900",
    ...others
  } = props;

  return (
    <Tooltip
      title={title}
      placement={placement}
      arrow
      slotProps={{
        tooltip: {
          sx: {
            backgroundColor: tooltipBgColor,
            color: tooltipTextColor,
            fontWeight: "fontWeightBold",
            fontSize: "14px",
            textTransform: isCapital ? "capitalize" : "none",
            boxShadow: 1,
            height: "26px",
            p: "4px 8px",
            borderRadius: "4px",
          },
        },
        arrow: {
          sx: {
            color: tooltipBgColor,
          },
        },
      }}
      {...others}
    >
      <Box component="span">{children}</Box>
    </Tooltip>
  );
};
