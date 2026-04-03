"use client";
import { LockIcon } from "../../icons";
import { convertToTitleCase, pxToRem } from "@shared/utils";
import { BoxLayout, SpaceLayout, StackLayout } from "../../layouts";
import { defaultFieldsCardStyles } from "./DefaultFieldsCard.styles";
import { CustomTypography } from "../../custom-typography";

export const DefaultFieldsCard = (props: any) => {
  const { title, type, isRequired } = props;

  return (
    <BoxLayout customStyles={defaultFieldsCardStyles?.container}>
      <StackLayout
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
      >
        <CustomTypography
          variant="body2"
          color="grey.400"
          fontWeight={500}
          lineHeight={pxToRem(24)}
          letterSpacing="0%"
        >
          {title}
        </CustomTypography>
        <LockIcon />
      </StackLayout>
      <SpaceLayout bottom={1} top={1}>
        <CustomTypography
          variant="subtitle1"
          color="grey.400"
          lineHeight={pxToRem(20)}
          letterSpacing="0%"
        >
          Type:{" "}
          <CustomTypography
            component="span"
            variant="subtitle1"
            color="grey.400"
            lineHeight={pxToRem(20)}
            letterSpacing="0%"
          >
            {convertToTitleCase?.(type)}
          </CustomTypography>
        </CustomTypography>
      </SpaceLayout>

      <CustomTypography
        variant="subtitle1"
        color="grey.400"
        lineHeight={pxToRem(20)}
        letterSpacing="0%"
      >
        {isRequired ? "Required" : "Optional"}
      </CustomTypography>
    </BoxLayout>
  );
};

export default DefaultFieldsCard;
