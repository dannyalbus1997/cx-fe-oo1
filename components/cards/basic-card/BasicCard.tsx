import { BoxLayout } from "../../layouts";
import { basicCardStyles } from "./BasicCard.styles";

export const BasicCard = (props: any) => {
  const {
    children,
    customStyles = {},
    padding = 2,
    borderRadius = 2,
    boxShadow = 26,
    backgroundColor = "common.white",
    height = "auto",
  } = props;

  return (
    <BoxLayout
      customStyles={basicCardStyles.container?.(customStyles, {
        padding,
        borderRadius,
        boxShadow,
        backgroundColor,
        height,
      })}
    >
      {children}
    </BoxLayout>
  );
};

export default BasicCard;
