"use client";
import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const CurrenciesIcon = (props: IconProps) => {
  const {
    width = "20px",
    height = "20px",
    sx = {},
    fill = "common.comet",
    iconColor = fill,
    hoverColor,
  } = props;

  return (
    <SvgIcon
      sx={{
        width,
        height,
        color: iconColor,
        "&:hover": { color: hoverColor },
        ...sx,
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.1883 12.4137C18.1883 15.3383 15.8176 17.709 12.893 17.709C9.96836 17.709 7.59766 15.3383 7.59766 12.4137C7.59766 12.2402 7.60586 12.0691 7.62227 11.9C10.1367 11.6578 12.1371 9.65742 12.3793 7.14297C12.5484 7.12656 12.7195 7.11836 12.893 7.11836C15.8176 7.11836 18.1883 9.48906 18.1883 12.4137Z"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinejoin="round"
        />
        <path
          d="M12.4031 6.63047C12.4031 6.80391 12.3949 6.975 12.3785 7.14414C12.1363 9.65859 10.1359 11.659 7.62148 11.9012C7.45234 11.9176 7.28125 11.9258 7.10781 11.9258C4.1832 11.9258 1.8125 9.55508 1.8125 6.63047C1.8125 3.70586 4.1832 1.33516 7.10781 1.33516C10.0324 1.33516 12.4031 3.70586 12.4031 6.63047Z"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinejoin="round"
        />
        <path
          d="M5.92969 8.98242H7.10645C7.75637 8.98242 8.2832 8.45559 8.2832 7.80566C8.2832 7.15574 7.75637 6.62891 7.10645 6.62891C6.45652 6.62891 5.92969 6.10207 5.92969 5.45215C5.92969 4.80223 6.45652 4.27539 7.10645 4.27539H8.2832"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.10938 4.27539V3.57309"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.10938 9.68555V8.98324"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.9034 10.6869C14.4173 10.1214 13.6973 9.76273 12.893 9.76273C11.429 9.76273 10.2422 10.9496 10.2422 12.4136C10.2422 13.8776 11.429 15.0645 12.893 15.0645C13.6973 15.0645 14.4173 14.7058 14.9034 14.1403"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.2422 12.4141H13.1904"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.29301 18.457C4.63691 17.6535 2.39277 15.5088 1.29297 12.9752"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.585938 14.3262L1.15484 12.6349L2.84609 13.2038"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.707 0.585743C15.3525 1.38602 17.5892 3.51676 18.6938 6.03711"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.4125 4.71691L18.8436 6.4082L17.1523 5.8393"
          stroke="#565656"
          strokeWidth="1.17187"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
};

export default CurrenciesIcon;
