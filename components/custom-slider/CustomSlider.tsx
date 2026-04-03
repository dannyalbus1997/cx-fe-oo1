import { Slider } from "@mui/material";

const CustomSlider = (props: any) => {
  const {
    children,
    orientation = "horizontal",
    customStyles,
    marks,
    scale,
    step,
    value,
    onChange,
    onChangeCommitted,
    valueLabelDisplay = "off",
    min,
    max,
    disabled = false,
    disableSwap = false,
    shiftStep,
    size = "small",
    slots,
    slotProps,
    color = "primary.main",
    tabIndex,
    track = "normal",
    valueLabelFormat,
  } = props;

  return (
    <Slider
      size={size}
      orientation={orientation}
      marks={marks}
      scale={scale}
      step={step}
      value={value}
      onChange={onChange}
      onChangeCommitted={onChangeCommitted}
      valueLabelDisplay={valueLabelDisplay}
      min={min}
      max={max}
      disabled={disabled}
      disableSwap={disableSwap}
      shiftStep={shiftStep}
      slotProps={slotProps}
      slots={slots}
      tabIndex={tabIndex}
      track={track}
      valueLabelFormat={valueLabelFormat}
      sx={{ color: color, ...customStyles }}
    >
      {children}
    </Slider>
  );
};

export default CustomSlider;
