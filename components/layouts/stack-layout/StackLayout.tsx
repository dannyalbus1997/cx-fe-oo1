import { Stack } from "@mui/material";

const StackLayout = (props: any) => {
  const {
    children,
    component = "div",
    customStyles,
    direction = "column",
    useFlexGap = true,
    spacing = 0,
    divider = null,
    flexWrap = "wrap",
    justifyContent = "flex-start",
    alignItems = "normal",
    onClick = undefined,
    dataId = undefined,
    dataIndex = undefined,
    flexGrow,
  } = props;

  return (
    <Stack
      direction={direction}
      spacing={spacing}
      sx={{ flexWrap, justifyContent, alignItems, flexGrow, ...customStyles }}
      component={component}
      divider={divider}
      useFlexGap={useFlexGap}
      onClick={onClick}
      data-id={dataId}
      data-index={dataIndex}
    >
      {children}
    </Stack>
  );
};

export default StackLayout;
