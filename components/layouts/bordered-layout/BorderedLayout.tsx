import { BoxLayout } from "../box-layout";

export const BorderedLayout = (props: any) => {
  const {
    children,
    borderColor = "grey.700",
    borderRadius = 2,
    padding = 1,
    borderWidth = 1,
    borderStyle = "solid",
  } = props;

  return (
    <BoxLayout
      customStyles={{
        border: `${borderWidth}px ${borderStyle}`,
        borderColor: borderColor,
        borderRadius: borderRadius,
        padding: padding,
      }}
    >
      {children}
    </BoxLayout>
  );
};

export default BorderedLayout;
