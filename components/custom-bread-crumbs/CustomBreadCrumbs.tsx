"use client";

import React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "next/link";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

interface BreadcrumbObjectTypes {
  key: string;
  value: string;
  link?: string;
}
interface BreadcrumbArrayTypes {
  breadcrumbs: BreadcrumbObjectTypes[];
}

const CustomBreadCrumbs: React.FC<BreadcrumbArrayTypes> = ({
  breadcrumbs,
}: BreadcrumbArrayTypes) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        {breadcrumbs?.map((item: BreadcrumbObjectTypes) => (
          <NavLink key={item?.key} color="inherit" href={`${item.link}`}>
            <Typography variant="body2" fontWeight={500}>
              {item.value}
            </Typography>
          </NavLink>
        ))}
      </Breadcrumbs>
    </Box>
  );
};

export default CustomBreadCrumbs;

const NavLink = styled(Link)(({ theme }) => ({
  fontSize: "16px",
  fontWeight: "500",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
}));
