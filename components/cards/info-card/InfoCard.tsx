import {
  CustomTypography,
  DateRangeIcon,
  StackLayout,
  GroupsIcon,
  LogInfo,
} from "@root/components";
import { infoCardStyles } from "./InfoCard.styles";
import { DATE_TIME_FORMATS, localeDateTime } from "@shared/utils";
import { Avatar } from "@mui/material";

export const InfoCard = (props: any) => {
  const {
    backgroundColor,
    Icon = null,
    title,
    category,
    date,
    users,
    hasUsers = true,
    dateFormat = DATE_TIME_FORMATS?.MMMM_D_YYYY,
    info,
    hasRangeDate = false,
    startDate,
    endDate,
  } = props;

  const formattedDate = localeDateTime(date, dateFormat);

  return (
    <StackLayout
      customStyles={infoCardStyles?.container(backgroundColor)}
      direction="row"
      justifyContent="space-between"
      alignItems="center"
    >
      <StackLayout direction="row" spacing={2} flexWrap="nowrap">
        {Icon !== null && (
          <Avatar>
            <Icon iconColor="common.white" height="24px" width="24px" />
          </Avatar>
        )}
        <StackLayout direction="column" spacing={1}>
          <LogInfo performer={category} logType={title || "---"} log={info} />
          <StackLayout direction="row" alignItems="center" spacing={1}>
            <DateRangeIcon
              height="18px"
              width="18px"
              iconColor="common.comet"
            />
            {!hasRangeDate && (
              <CustomTypography variant="subtitle2" fontWeight={600}>
                Due by: {formattedDate}
              </CustomTypography>
            )}

            {hasRangeDate && (
              <CustomTypography variant="subtitle2" fontWeight={600}>
                {startDate} - {endDate}
              </CustomTypography>
            )}
          </StackLayout>
        </StackLayout>
      </StackLayout>
      {hasUsers && (
        <StackLayout direction="row" alignItems="center" spacing={1}>
          <GroupsIcon iconColor="grey.400" />
          <CustomTypography variant="subtitle2">{users}</CustomTypography>
        </StackLayout>
      )}
    </StackLayout>
  );
};

export default InfoCard;
