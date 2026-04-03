import { Box, Button, Typography } from "@mui/material";
import { IApiErrorStateProps } from "./ApiErrorState.interface";
import { ApiErrorStateImg } from "../../images";
import Image from "next/image";

const ApiErrorState = (props: IApiErrorStateProps) => {
  const {
    height = "50vh",
    sx,
    imageVisibility = true,
    src = ApiErrorStateImg,
    messageVisibility = false,
    message = "No Data Found",
    children,
    buttonVisibility = false,
    buttonText = "Try Again",
    buttonClick = undefined,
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
          <Typography
            variant={"h5"}
            color={"grey.400"}
            sx={{ textAlign: "center" }}
          >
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
          onClick={buttonClick}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
};

export default ApiErrorState;
