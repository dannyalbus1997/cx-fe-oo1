"use client";

import { makePaymentStyles } from "./make-payment.styles";
import { BoxLayout, CustomTypography, StackLayout, CommonCard, CardContent } from "@root/components";
import useMakePayment from "./use-make-payment";
import { makePaymentCardsData } from "./make-payment.data";

const MakePayment = () => {
  const { handleCardClick } = useMakePayment();

  return (
    <StackLayout alignItems="center" justifyContent="center" customStyles={makePaymentStyles?.container}>
      <BoxLayout customStyles={makePaymentStyles?.headerBox}>
        <CustomTypography
          variant="textLgBold"
          color="grayscale.800"
        >
          Make a Payment
        </CustomTypography>
        <CustomTypography variant="textSm" color="grayscale.600">
          Select the type of payment you want to process.
        </CustomTypography>
      </BoxLayout>
      <StackLayout
        direction={{ xs: "column", md: "row" }}
        spacing={3}
      >
        {makePaymentCardsData?.map(({ action, title, description, href, Icon, iconProps }) => (
          <CommonCard
            key={action}
            onClick={() => handleCardClick(href)}
            customStyles={makePaymentStyles?.card}
          >
            <CardContent>
              <StackLayout justifyContent="center" alignItems="center">
                <BoxLayout customStyles={makePaymentStyles?.iconBox}>
                  <Icon {...iconProps} />
                </BoxLayout>
                <CustomTypography
                  variant="xsMedium"
                  color="primary.light"
                  customStyles={makePaymentStyles?.cardTypography}
                >
                  {title}
                </CustomTypography>
                <CustomTypography variant="textMd" color="grayscale.500" customStyles={makePaymentStyles?.textStyles}>
                  {description}
                </CustomTypography>
              </StackLayout>
            </CardContent>
          </CommonCard>
        ))}
      </StackLayout>
    </StackLayout>
  );
};

export default MakePayment;

