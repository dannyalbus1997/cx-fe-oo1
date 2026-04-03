import type { Dayjs, ManipulateType } from "dayjs";
import dayjs from "dayjs";
import {
  DATE_RANGE_DURATIONS,
  DATE_TIME_FORMATS,
  MINUTES_DURATIONS,
} from "../constants";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const {
  JUST_NOW,
  MINUTES_IN_DAY,
  MINUTES_IN_HOUR,
  MINUTES_IN_MONTH,
  MINUTES_IN_YEAR,
} = MINUTES_DURATIONS;

export type DayjsI = Dayjs;

export const nowDate = () => dayjs();

export const generateDate = (date: string | Date) => dayjs(date);

export const localeDateTime = (date: string, format?: string) => {
  const localeDate = dayjs(date?.slice?.(0, -1));
  const formattedDate = !!format
    ? localeDate?.format(format)
    : new Date(localeDate?.format());
  return formattedDate;
};

export const isoDateString = (date: Date | any) =>
  dayjs(date)?.format(DATE_TIME_FORMATS?.ISO_STRING);

export const otherDateFormat = (
  date?: Date | string | Dayjs,
  format?: string,
) => dayjs(date)?.format(format);

export const otherTimeFormat = (time: string | Dayjs, format?: string) =>
  dayjs(time, format);

export const isTodayDate = (inputDate: Date) => {
  const today = new Date();

  return (
    inputDate.getFullYear() === today.getFullYear() &&
    inputDate.getMonth() === today.getMonth() &&
    inputDate.getDate() === today.getDate()
  );
};

export const getFormattedDate = (year: number, month: number, day: number) => {
  const inputDate = new Date(year, month, day);
  return isTodayDate(inputDate)
    ? `TODAY ${otherDateFormat(inputDate, DATE_TIME_FORMATS?.DD_MMM_YYYY)}`
    : otherDateFormat(
        inputDate,
        DATE_TIME_FORMATS?.FULL_WEEK_NAME_DATE_SHORT_MONTH_YEAR,
      );
};

export const formatTimeDifference = (isoDateString?: string | Date) => {
  const diffMinutes = dayjs()?.diff(dayjs(isoDateString), "minute");

  if (diffMinutes <= JUST_NOW) {
    return "Just now";
  }

  if (diffMinutes < MINUTES_IN_HOUR) {
    return formatTimeUnit(diffMinutes, "minute");
  }

  if (diffMinutes < MINUTES_IN_DAY) {
    return formatTimeUnit(diffMinutes, "hour", MINUTES_IN_HOUR);
  }
  if (diffMinutes < MINUTES_IN_MONTH) {
    return formatTimeUnit(diffMinutes, "day", MINUTES_IN_DAY);
  }
  if (diffMinutes < MINUTES_IN_YEAR) {
    return formatTimeUnit(diffMinutes, "month", MINUTES_IN_MONTH);
  }

  return formatTimeUnit(diffMinutes, "year", MINUTES_IN_YEAR);
};

const formatTimeUnit = (diff: number, unit: string, base: number = 1) => {
  const value = Math?.floor(diff / base);
  return `${value} ${unit}${value !== 1 ? "s" : ""} ago`;
};

export const formatTimeAgo = (date: string) => {
  return dayjs(date).fromNow();
};

export const getPastDate = (
  duration: number = 1,
  unit: ManipulateType = "day",
) => {
  return dayjs().subtract(duration, unit);
};

export const getDateRange = (dateRange: string) => {
  switch (dateRange) {
    case DATE_RANGE_DURATIONS?.TODAY:
      return {
        startDate: dayjs().startOf("day"),
        endDate: dayjs().endOf("day"),
      };
    case DATE_RANGE_DURATIONS?.YESTERDAY:
      return {
        startDate: getPastDate(3).startOf("day"),
        endDate: getPastDate(3).endOf("day"),
      };
    case DATE_RANGE_DURATIONS?.LAST_7_DAYS:
      return {
        startDate: getPastDate(7).startOf("day"),
        endDate: dayjs().endOf("day"),
      };
    case DATE_RANGE_DURATIONS?.LAST_30_DAYS:
      return {
        startDate: getPastDate(30).startOf("day"),
        endDate: dayjs().endOf("day"),
      };
    default:
      return {
        startDate: dayjs().startOf("day"),
        endDate: dayjs().endOf("day"),
      };
  }
};

export const isBeforeDate = (
  date?: Date | string | Dayjs,
  dateToCompare: Date | string | Dayjs = new Date(),
) => {
  return dayjs(date).isBefore(dayjs(dateToCompare));
};

export const getFutureDate = (
  days: number = 1,
  unit: ManipulateType = "day",
) => {
  return dayjs().add(days, unit);
};

export const formatToDate = (value: any) => dayjs(value).toDate();

export const getDayOfWeek = (date: any) => dayjs(date).toDate().getDay();

export const convertToDate = (dateValue?: any) => {
  if (!dateValue) return null;

  if (Array.isArray(dateValue) && dateValue.length > 0) {
    return dayjs(dateValue[0]).toDate();
  }
  return dayjs(dateValue).toDate();
};

export const getCurrentMonthYear = () => {
  return {
    monthNumber: nowDate().month() + 1,
    monthShort: nowDate().format("MMM"),
    monthLong: nowDate().format("MMMM"),
    year: nowDate().year(),
  };
};

export const getLastYears = (
  count: number = 5,
  includeCurrent: boolean = true,
) => {
  const currentYear = nowDate().year();
  const start = includeCurrent ? 0 : 1;
  return Array.from({ length: count }, (_, i) => currentYear - i - start);
};

export const formatTimerDurations = (
  seconds: number,
  format: string,
): string => {
  const totalSeconds = Math.max(0, Math.floor(seconds));

  const formatLower = format.toLowerCase();
  const hasHours = formatLower.includes("hh") || formatLower.includes("h");
  const hasMinutes = formatLower.includes("mm") || formatLower.includes("m");

  let hours = 0;
  let minutes = 0;
  let secs = totalSeconds;

  if (hasHours) {
    hours = Math.floor(totalSeconds / 3600);
    secs = totalSeconds % 3600;
  }

  if (hasMinutes) {
    minutes = Math.floor(secs / 60);
    secs = secs % 60;
  } else if (hasHours) {
    minutes = Math.floor(secs / 60);
    secs = secs % 60;
  }

  let formatted = format;

  if (formatLower.includes("hh")) {
    const regex = /hh/gi;
    formatted = formatted.replace(regex, String(hours).padStart(2, "0"));
  } else if (formatLower.includes("h") && !formatLower.includes("hh")) {
    const regex = /\bh\b/gi;
    formatted = formatted.replace(regex, String(hours));
  }

  if (formatLower.includes("mm")) {
    const regex = /mm/gi;
    formatted = formatted.replace(regex, String(minutes).padStart(2, "0"));
  } else if (formatLower.includes("m") && !formatLower.includes("mm")) {
    const regex = /\bm\b/gi;
    formatted = formatted.replace(regex, String(minutes));
  }

  if (formatLower.includes("ss")) {
    const regex = /ss/gi;
    formatted = formatted.replace(regex, String(secs).padStart(2, "0"));
  } else if (formatLower.includes("s") && !formatLower.includes("ss")) {
    const regex = /\bs\b/gi;
    formatted = formatted.replace(regex, String(secs));
  }

  return formatted;
};
