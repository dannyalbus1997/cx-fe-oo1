import {
  BoxLayout,
  Button,
  CommonLink,
  CustomTypography,
  SpaceLayout,
  StackLayout,
} from "@root/components";
import { scrollCardStyles } from "./ScrollCard.styles";

export const ScrollCard = (props: any) => {
  const {
    title = "  ",
    children,
    buttonText = "View All",
    buttonLink = "#",
    buttonPosition = "center",
    hasButton = true,
  } = props;

  return (
    <StackLayout flexWarp="nowrap" customStyles={scrollCardStyles.container}>
      <SpaceLayout bottom={1}>
        <CustomTypography variant="h6">{title}</CustomTypography>
      </SpaceLayout>
      <BoxLayout customStyles={scrollCardStyles.scrollableContainer}>
        {children}
      </BoxLayout>
      <SpaceLayout top={1}>
        {hasButton && (
          <CommonLink href={buttonLink}>
            <StackLayout
              direction="row"
              justifyContent={buttonPosition}
              alignItems="center"
            >
              <Button variant="contained">{buttonText}</Button>
            </StackLayout>
          </CommonLink>
        )}
      </SpaceLayout>
    </StackLayout>
  );
};

export default ScrollCard;
