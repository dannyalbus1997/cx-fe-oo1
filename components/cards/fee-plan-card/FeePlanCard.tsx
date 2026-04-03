import React from "react";
import Image from "next/image";
import {
  CustomTypography,
  BoxLayout,
  CommonTextField,
  StackLayout,
} from "@root/components";
import { FeePlanCardProps } from "./FeePlanCard.interface";
import { commonFeeCardStyles } from "./FeePlanCard.styles";
import { GBP, EUR } from "@root/images";

const FeePlanCard = (props: FeePlanCardProps) => {
  const { serviceProvider, currencyCode, fee, onChange, disabled = false } = props;

  const handleChange = (name: string, value: string | number) => {
    if (onChange) {
      onChange(name, Number(value) || 0);
    }
  };

  const getFlagImage = () => {
    if (currencyCode === "GBP") return GBP;
    if (currencyCode === "EUR") return EUR;
    return GBP; 
  };

  return (
    <BoxLayout sx={commonFeeCardStyles?.mainCardStyles}>
      <StackLayout
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={commonFeeCardStyles?.rowStyles}
      >
        <CustomTypography
          variant="textMd"
          customStyles={commonFeeCardStyles?.labelStyles}
        >
          Service Provider
        </CustomTypography>
        <CustomTypography
          variant="textMd"
          customStyles={commonFeeCardStyles?.valueStyles}
        >
          {serviceProvider}
        </CustomTypography>
      </StackLayout>

      <StackLayout
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={commonFeeCardStyles?.rowStyles}
      >
        <CustomTypography
          variant="textMd"
          customStyles={commonFeeCardStyles?.labelStyles}
        >
          Currency
        </CustomTypography>
        <StackLayout direction="row" spacing={1} alignItems="center">
          <Image
            src={getFlagImage()}
            alt={currencyCode}
            width={20}
            height={20}
            style={{ borderRadius: "50%" }}
            
          />
          <CustomTypography
            variant="textMd"
            customStyles={commonFeeCardStyles?.valueStyles}
          >
            {currencyCode}
          </CustomTypography>
        </StackLayout>
      </StackLayout>

      <StackLayout
        direction="column"
        spacing={1}
        sx={commonFeeCardStyles?.feeRowStyles}
      >
        <CustomTypography
          variant="textMdMedium"
          customStyles={commonFeeCardStyles?.feeLabelStyles}
        >
          Fee
        </CustomTypography>
        <CommonTextField
          name={fee?.name}
          type="number"
          value={fee?.value ?? 0}
          placeholder="0.00"
          size="small"
          disabled={disabled}                    
          onChangeHandler={(value) => handleChange(fee?.name, value)}
          slotProps={{
            input: {
              step: 0.01,
            },
          }}
          sx={commonFeeCardStyles?.feeInputStyles}
        />
      </StackLayout>
    </BoxLayout>
  );
};

export default FeePlanCard;
