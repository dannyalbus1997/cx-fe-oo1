"use client";
import { getFullName, otherDateFormat } from "@shared/utils";
import { ActivityCardPropsI } from "./ActivityCard.interface";
import { CustomTypography } from "../../custom-typography";
import { TruncateText } from "../../truncate-text";
import { BoxLayout, StackLayout } from "../../layouts";
import { activityCardStyles } from "./ActivityCard.styles";
import { LogInfo } from "../../data-display/log-info";
import { Avatar } from "@mui/material";

export const ActivityCard = (props: ActivityCardPropsI) => {
  const {
    Icon = null,
    firstName,
    lastName,
    activityType,
    moduleName,
    activityDate,
    dateFormat,
  } = props;

  return (
    <StackLayout
      direction="row"
      spacing={2}
      customStyles={activityCardStyles?.container}
    >
      {Icon !== null && (
        <Avatar>
          <Icon iconColor="common.white" height="24px" width="24px" />
        </Avatar>
      )}
      <BoxLayout>
        <LogInfo
          performer={getFullName(firstName, lastName)}
          logType={`has ${activityType?.toLowerCase()}`}
          log={<TruncateText text={moduleName} size={35} isCapital={false} />}
        />
        <CustomTypography color={"grey.600"} component={"p"} variant="body3">
          {otherDateFormat(activityDate, dateFormat)}
        </CustomTypography>
      </BoxLayout>
    </StackLayout>
  );
};

export default ActivityCard;
