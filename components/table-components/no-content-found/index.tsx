"use client";

import { Box, Typography } from "@mui/material";
import { INoContentFoundProps } from "./no-content-found.interface";
import { NoDataFound } from "../../../images";
import Image from "next/image";
import { Button } from "../../buttons";

export function NoContentFound(props: INoContentFoundProps) {
  const {
    height = "50vh",
    sx,
    imageVisibility = true,
    src = NoDataFound,
    messageVisibility = false,
    message = "No Data Found",
    children,
    buttonVisibility = false,
    buttonText = "Refresh",
    buttonClick,
    buttonProps,
  } = props;

  return (
    <Box
      sx={{
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        overflow: "hidden",
        ...sx,
      }}
    >
      {imageVisibility && (
        <Box sx={{ flexShrink: 0, maxHeight: "40vh" }}>
          <Image
            src={src}
            alt={"No Data Found"}
            width={2000}
            height={1600}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>
      )}

      {messageVisibility &&
        (typeof message === "string" ? (
          <Typography variant={"h5"} color={"grey.100"}>
            {message}
          </Typography>
        ) : (
          message
        ))}

      {children}

      {buttonVisibility && (
        <Button
          className={"small"}
          variant={"contained"}
          onClick={() => buttonClick?.()}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
}
