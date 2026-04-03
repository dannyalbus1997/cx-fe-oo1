"use client";
import React from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { issueCardStyles } from "./IssueCard.styles";
import { BoxLayout } from "../../layouts";
import { TruncateText } from "../../truncate-text";
import { ChipStatus } from "../../chips";
import { IssueCardI } from "./IssueCard.interface";
import {
  formatTimeAgo,
  generateDate,
  nowDate,
  otherDateFormat,
} from "@shared/utils";
import { CardContent, CommonCard } from "../custom-card";
import { CustomTypography } from "../../custom-typography";

dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);

const IssueCard: React.FC<IssueCardI> = ({
  title,
  status,
  type,
  icon,
  count,
  location,
  date,
  time,
  dateTime,
  taskType,
  createdByName,
  isLocation,
  isRecentlyOpen,
  isLocated,
  located,
  sx,
}: IssueCardI) => {
  const getDateLabel = () => {
    if (!date) return null;
    const dateValue = typeof date === "number" ? new Date(date) : date;
    const getDate = generateDate(dateValue);

    if (time) {
      const diffHrs = nowDate().diff(getDate, "hour");
      return diffHrs <= 3
        ? formatTimeAgo(dateValue as string)
        : otherDateFormat(getDate, "hh:mm:A");
    }
    if (dateTime) {
      return otherDateFormat(getDate, "D MMMM YYYY, hh:mm A");
    }
    return otherDateFormat(getDate, "D MMMM YYYY");
  };
  return (
    <CommonCard customStyles={issueCardStyles.cardStyle(sx)}>
      <BoxLayout customStyles={issueCardStyles.topContainer}>
        <BoxLayout customStyles={{ flex: 2 }}>
          <BoxLayout customStyles={issueCardStyles.titleRow}>
            <BoxLayout customStyles={issueCardStyles.titleIconWrapper}>
              {icon && (
                <BoxLayout customStyles={issueCardStyles.iconWrapper}>
                  {icon}
                </BoxLayout>
              )}
              <CardContent customStyles={issueCardStyles.cardContent}>
                {title && (
                  <CustomTypography
                    variant="body1"
                    color="grey.400"
                    customStyles={issueCardStyles.titleText}
                    component="div"
                  >
                    <TruncateText text={title} size="12" />
                  </CustomTypography>
                )}
              </CardContent>
            </BoxLayout>
            <ChipStatus type={type as any} label={status} size="small" />
          </BoxLayout>

          <BoxLayout customStyles={issueCardStyles.midContainer}>
            <BoxLayout customStyles={issueCardStyles.midInnerRow}>
              <BoxLayout customStyles={issueCardStyles.countAndLocationRow}>
                <BoxLayout customStyles={issueCardStyles.countBox}>
                  <CustomTypography variant="body2">{count}</CustomTypography>
                </BoxLayout>
                {isLocated && (
                  <CustomTypography variant="body2">{located}</CustomTypography>
                )}
              </BoxLayout>
              <BoxLayout customStyles={issueCardStyles.dateBox}>
                {isLocated && (
                  <CustomTypography variant="subtitle1">
                    {getDateLabel()}
                  </CustomTypography>
                )}
              </BoxLayout>
            </BoxLayout>
            {isLocation && (
              <BoxLayout customStyles={issueCardStyles.locationBox}>
                <CustomTypography variant="body2" component="div">
                  <TruncateText text={location} size="10" />
                </CustomTypography>
              </BoxLayout>
            )}
          </BoxLayout>
        </BoxLayout>
        <BoxLayout customStyles={issueCardStyles.bottomRow}>
          <CustomTypography variant="body2">{createdByName}</CustomTypography>
          <CustomTypography variant="subtitle1" sx={issueCardStyles.taskType}>
            {taskType}
          </CustomTypography>
          {!!isRecentlyOpen && (
            <CustomTypography variant="subtitle1">
              {getDateLabel()}
            </CustomTypography>
          )}
        </BoxLayout>
      </BoxLayout>
    </CommonCard>
  );
};
export default IssueCard;
