"use client";

import React, { ReactNode } from "react";
import { Box, ButtonProps, Card, Typography } from "@mui/material";
import { Button } from "../buttons";

interface IChildrenCard {
  breadCrumbsChildren?: ReactNode;
  children: ReactNode;
  title: string;
  subtitle?: string;
  actionBtn?: boolean;
  actionBtnProps?: ButtonProps;
  actionBtnTitle?: string;
  backgroundImageUrl?: string;
  navigationBar?: ReactNode;
  customStyles?: any;
  visibility?: boolean;
}

const ChildrenCard: React.FC<IChildrenCard> = (props: IChildrenCard) => {
  const {
    breadCrumbsChildren,
    children,
    title,
    subtitle,
    actionBtn = false,
    actionBtnProps = {
      variant: "contained",
      color: "primary",
      size: "small",
    },
    actionBtnTitle = "Action",
    backgroundImageUrl,
    navigationBar,
    customStyles,
    visibility = true,
  } = props;

  if (!visibility) return <>{children}</>;

  return (
    <Box
      sx={{
        // pt: breadCrumbsChildren ? 1.2 : 3.4,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        flexDirection={{ xs: "column", sm: "row" }}
      >
        <Box display="flex" flexDirection="column">
          {breadCrumbsChildren}
          <Typography variant="xlBold" color="grayscale.800">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="textMd" color="grayscale.500" mt={0.5}>
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box>
          {actionBtn && <Button {...actionBtnProps}>{actionBtnTitle}</Button>}
          {navigationBar && <Box>{navigationBar}</Box>}
        </Box>
      </Box>

      <Card
        sx={{
          bgcolor: backgroundImageUrl ? "transparent" : "common.white",
          backgroundImage: backgroundImageUrl
            ? `url(${backgroundImageUrl})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          boxShadow: 3,
          p: 2.4,
          mt: 1.2,
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          borderRadius: "16px",
        }}
      >
        <Box
          sx={{
            overflowY: "auto",
            overflowX: "hidden",
            flex: 1,
            backdropFilter: backgroundImageUrl ? "blur(2px)" : "none",
            ...customStyles,
          }}
        >
          {children}
        </Box>
      </Card>
    </Box>
  );
};

export default ChildrenCard;
