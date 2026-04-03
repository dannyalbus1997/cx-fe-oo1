import {
  CustomTypography,
  StackLayout,
  TruncateText,
  Button,
  BoxLayout,
  ChipStatus,
  SpaceLayout,
  CommonLinearProgress,
} from "@root/components";
import {
  CHIP_TYPE,
  DATE_TIME_FORMATS,
  getInitials,
  LINEAR_PROGRESS_VARIANTS,
  otherDateFormat,
  pxToRem,
} from "@shared/utils";
import { dynamicListCardStyles } from "./DynamicListCard.styles";
import Link from "next/link";

const DynamicListCard = (props: any) => {
  const {
    imageSrc,
    title,
    description,
    status,
    endDate,
    totalProgress,
    hasProgress = false,
    listItems = [],
    statusChipType = CHIP_TYPE?.DEFAULT,
    buttonText = "View Details",
    buttonLink = "#",
    buttons = [],
    onBtnClick = undefined,
    id,
    disabledLink = false,
  } = props;

  const handleBtnClick = (e: any) => {
    if (onBtnClick === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    onBtnClick?.(e);
  };

  return (
    <StackLayout spacing={2} customStyles={dynamicListCardStyles.container}>
      {/* <CommonAvatar
        width="100%"
        height={pxToRem(150)}
        avatarSrc={imageSrc}
        variant="rounded"
        nameInitial={getInitials(title, undefined, true)}
      /> */}
      <BoxLayout customStyles={dynamicListCardStyles?.flexGrowBox}>
        <ChipStatus
          label={status}
          type={statusChipType ?? CHIP_TYPE?.DEFAULT}
          shape="rounded"
          size="small"
        />
        <SpaceLayout top={1} bottom={1}>
          <CustomTypography
            variant="body2"
            component={"div"}
            lineHeight={pxToRem(24)}
            letterSpacing="0%"
            fontWeight={600}
            customStyles={dynamicListCardStyles?.hyphenatedText}
          >
            <TruncateText text={title} size={40} />
          </CustomTypography>
        </SpaceLayout>
        <CustomTypography
          variant="subtitle1"
          component={"div"}
          lineHeight={pxToRem(20)}
          letterSpacing="0%"
          customStyles={dynamicListCardStyles?.hyphenatedText}
        >
          <TruncateText text={description} size={40} />
        </CustomTypography>
      </BoxLayout>
      <BoxLayout customStyles={dynamicListCardStyles?.paddedBox}>
        <SpaceLayout bottom={1}>
          {!!buttons?.length &&
            buttons?.map((button: any) => (
              <Link href={button?.link ?? "#"}>
                <Button
                  data-id={button?.id}
                  onClick={handleBtnClick}
                  variant="contained"
                  size="small"
                >
                  {button?.text}
                </Button>
              </Link>
            ))}
          {!buttons?.length && (
            <Link href={disabledLink ? "#" : (buttonLink ?? "#")}>
              <Button
                data-id={id}
                onClick={handleBtnClick}
                variant="contained"
                size="small"
                disabled={disabledLink}
              >
                {buttonText}
              </Button>
            </Link>
          )}
        </SpaceLayout>
        {hasProgress && (
          <>
            <SpaceLayout top={1} bottom={1}>
              <StackLayout
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                spacing={1}
              >
                <CustomTypography
                  variant="subtitle2"
                  component="div"
                  lineHeight={pxToRem(20)}
                  letterSpacing="0%"
                  fontWeight={500}
                >
                  Completed {totalProgress ?? 0}%
                </CustomTypography>
                {endDate && (
                  <CustomTypography
                    variant="subtitle2"
                    component="div"
                    lineHeight={pxToRem(20)}
                    letterSpacing="0%"
                    fontWeight={500}
                  >
                    Due by:{" "}
                    {endDate !== null
                      ? otherDateFormat(
                          endDate,
                          DATE_TIME_FORMATS?.DD_MM_YYYY_FORWARD_SLASH,
                        )
                      : "---"}
                  </CustomTypography>
                )}
              </StackLayout>
            </SpaceLayout>
            <SpaceLayout bottom={1}>
              <CommonLinearProgress
                value={totalProgress ?? 0}
                variant={LINEAR_PROGRESS_VARIANTS?.DETERMINATE}
              />
            </SpaceLayout>
          </>
        )}
        {listItems?.length > 0 && (
          <StackLayout
            direction="row"
            spacing={0.5}
            alignItems="center"
            justifyContent="space-between"
          >
            {listItems?.map((item: any) => (
              <StackLayout
                key={item?.value}
                direction="row"
                spacing={0.2}
                alignItems="center"
                flexWrap="nowrap"
              >
                <CustomTypography
                  variant="caption"
                  lineHeight={pxToRem(15)}
                  letterSpacing="0%"
                  fontWeight={500}
                  component="span"
                >
                  {item?.label}
                </CustomTypography>
                <CustomTypography
                  variant="subtitle2"
                  lineHeight={pxToRem(17)}
                  letterSpacing="0%"
                  fontWeight={500}
                >
                  {item?.value}
                </CustomTypography>
              </StackLayout>
            ))}
          </StackLayout>
        )}
      </BoxLayout>
    </StackLayout>
  );
};

export default DynamicListCard;
