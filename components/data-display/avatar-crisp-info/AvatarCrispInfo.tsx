"use client";
import { BoxLayout, StackLayout } from "../../layouts";
import { CustomTypography } from "../../custom-typography";
import { Avatar } from "@mui/material";

export const AvatarCrispInfo = (props: any) => {
  const {
    isWrap = "nowrap",
    avatarSrc,
    avatarWidth,
    avatarHeight,
    avatarVariant,
    name = "---",
    nameInitial = "-",
    email,
    handleNameClick = undefined,
    isNameCapital = true,
    optionDetail,
    nameVariant = "body2",
    handleClick = undefined,
  } = props;

  return (
    <StackLayout
      direction="row"
      flexWrap={isWrap}
      alignItems={"center"}
      spacing={1}
      onClick={handleClick}
    >
      {/* <Avatar src={avatarSrc} width={avatarWidth} height={avatarHeight} variant={avatarVariant} /> */}

      <BoxLayout>
        <CustomTypography
          variant={nameVariant}
          component={"div"}
          onClick={handleNameClick}
          textTransform={isNameCapital ? "capitalize" : "none"}
        >
          {name}
        </CustomTypography>
        {!!email && (
          <CustomTypography variant="body3" component={"div"}>
            {email}
          </CustomTypography>
        )}
        {!!optionDetail && (
          <CustomTypography variant="body4" component={"div"}>
            {optionDetail}
          </CustomTypography>
        )}
      </BoxLayout>
    </StackLayout>
  );
};

export default AvatarCrispInfo;
