import {
  CustomTypography,
  DateRangeIcon,
  StackLayout,
  LogInfo,
  Button,
  CommonDivider,
  SpaceLayout,
} from "@root/components";
import { timelineCardStyles } from "./TimelineCard.styles";
import { DATE_TIME_FORMATS, localeDateTime } from "@shared/utils";
import Link from "next/link";
import { TimelineCardPropsI } from "./TimelineCard.interface";
import { Avatar } from "@mui/material";

export const TimelineCard = (props: TimelineCardPropsI) => {
  const {
    backgroundColor,
    Icon = null,
    title,
    category,
    date,
    dateFormat = DATE_TIME_FORMATS?.MMMM_DD_YYYY_WITH_12H_TIME,
    info,
    buttonLink = "#",
    buttonText = "View",
    hasDivider = true,
  } = props;

  const formattedDate = date ? localeDateTime(date, dateFormat) : "";

  return (
    <StackLayout
      customStyles={timelineCardStyles?.container(backgroundColor)}
      direction="row"
      justifyContent="space-between"
    >
      <StackLayout direction="row" spacing={2} flexWrap={"nowrap"}>
        {Icon !== null && (
          <StackLayout>
            <Avatar>
              <Icon iconColor="common.white" height="24px" width="24px" />
            </Avatar>
            {hasDivider && (
              <CommonDivider
                orientation="vertical"
                customStyles={timelineCardStyles?.dividerStyles}
              />
            )}
          </StackLayout>
        )}
        <StackLayout spacing={0.5} flexGrow={1}>
          <LogInfo performer={title} logType={category} log={info} />
          <StackLayout direction="row" alignItems="center" spacing={1}>
            <DateRangeIcon
              height="18px"
              width="18px"
              iconColor="common.comet"
            />
            <CustomTypography variant="subtitle2" fontWeight={600}>
              Due by: {formattedDate}
            </CustomTypography>
          </StackLayout>
        </StackLayout>
      </StackLayout>

      {buttonLink !== "#" && (
        <SpaceLayout bottom={0.5}>
          <Link href={buttonLink}>
            <Button variant="contained" size="small">
              {buttonText}
            </Button>
          </Link>
        </SpaceLayout>
      )}
    </StackLayout>
  );
};

export default TimelineCard;
