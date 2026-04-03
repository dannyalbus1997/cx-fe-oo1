import { CounterCardPropsI } from "./CounterCard.interface";
import { BoxLayout, CustomTypography, StackLayout } from "@root/components";
import { counterCardStyles } from "./CounterCard.styles";
import { pxToRem } from "@shared/utils";

const CounterCard = (props: CounterCardPropsI) => {
  const { heading, icon, count, textColor } = props;

  return (
    <StackLayout spacing={0.5} customStyles={counterCardStyles.container}>
      <CustomTypography
        variant="subtitle1"
        fontWeight={500}
        lineHeight={pxToRem(20)}
        letterSpacing="0%"
      >
        {heading}
      </CustomTypography>
      <BoxLayout customStyles={counterCardStyles.flexGrow} />
      <StackLayout direction="row" justifyContent="space-between" spacing={1}>
        <StackLayout
          direction="row"
          alignItems="center"
          justifyContent="center"
          flexWarp="nowrap"
        >
          {icon}
        </StackLayout>
        <CustomTypography
          variant="h2"
          fontWeight={700}
          color={textColor}
          lineHeight={pxToRem(58)}
          letterSpacing="0%"
        >
          {count}
        </CustomTypography>
      </StackLayout>
    </StackLayout>
  );
};

export default CounterCard;
