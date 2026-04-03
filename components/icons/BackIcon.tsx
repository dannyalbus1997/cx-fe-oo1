"use client";

import { SvgIcon } from "@mui/material";
import { IconProps } from "./icons.interface";

const BackIcon = (props: IconProps) => {
    const {
        width = "24px",
        height = "33px",
        sx = {},
        fill = "grey.600",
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.0303 5.03033C11.3232 4.73744 11.3232 4.26256 11.0303 3.96967C10.7374 3.67678 10.2626 3.67678 9.96967 3.96967L2.46967 11.4697C2.17678 11.7626 2.17678 12.2374 2.46967 12.5303L9.96967 20.0303C10.2626 20.3232 10.7374 20.3232 11.0303 20.0303C11.3232 19.7374 11.3232 19.2626 11.0303 18.9697L4.81066 12.75H21C21.4142 12.75 21.75 12.4142 21.75 12C21.75 11.5858 21.4142 11.25 21 11.25H4.81066L11.0303 5.03033Z" fill="#29333D" />
            </svg>
        </SvgIcon>
    );
};

export default BackIcon;
