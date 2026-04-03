import React from "react";
import {
  CustomTypography,
  BoxLayout,
  CommonTextField,
  ContainerGridLayout,
  ItemGridLayout,
} from "@root/components";
import { CommonFeeCardProps } from "./CommonFeeCard.interface";
import { commonFeeCardStyles } from "./CommonFeeCard.styles";

const CommonFeeCard = (props: CommonFeeCardProps) => {
  const { title, fields, onChange } = props;

  const handleChange = (name: string, value: string | number) => {
    if (onChange) {
      onChange(name, Number(value) || 0);
    }
  };

  return (
    <BoxLayout sx={commonFeeCardStyles?.mainCardStyles}>
      <CustomTypography variant="textMdMedium" customStyles={{ mb: 1 }}>
        {title}
      </CustomTypography>
      <ContainerGridLayout spacing={2}>
        {fields?.map((field) => (
          <ItemGridLayout
            key={field?.name}
            xs={12}
            sm={6}
            md={4}
            lg={3}
          >
            <CommonTextField
              name={field?.name}
              label={field?.label}
              type="number"
              defaultValue={field?.value}
              placeholder="0.00"
              size="small"
              onChangeHandler={(value) => handleChange(field?.name, value)}
              slotProps={{
                input: {
                  step: 0.01,
                },
              }}
            />
          </ItemGridLayout>
        ))}
      </ContainerGridLayout>
    </BoxLayout>
  );
};

export default CommonFeeCard;
