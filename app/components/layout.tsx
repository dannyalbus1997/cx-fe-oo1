"use client";

import { Box, Typography, Stack } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NonPrintArea, PrintArea } from "@root/components/print";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const componentPages = [
    {
      title: "Components",
      href: "/components",
    },
    {
      title: "Colors",
      href: "/components/colors",
    },
    {
      title: "Typography",
      href: "/components/typography",
    },
    {
      title: "Tables",
      href: "/components/tables",
    },
    {
      title: "RHF Fields",
      href: "/components/rhf",
    },
    {
      title: "Icons",
      href: "/components/icons",
    },
    {
      title: "Chips",
      href: "/components/chips",
    },
    {
      title: "Modals",
      href: "/components/modals",
    },
    {
      title: "Snackbars",
      href: "/components/snackbars",
    },
    {
      title: "UTILITY Functions",
      href: "/components/utility-functions",
    },
    {
      title: "Cards",
      href: "/components/cards",
    },
    {
      title: "Charts",
      href: "/components/charts",
    },
    {
      title: "Custom Fields",
      href: "/components/customFields",
    },
    {
      title: "Tabs",
      href: "/components/tabs",
    },
    {
      title: "Upload File",
      href: "/components/upload-file",
    },
    {
      title: "Record Count Chip",
      href: "/components/record-count-chip",
    },
    {
      title: "Truncate Text",
      href: "/components/truncate-text",
    },
    {
      title: "Progress Bars",
      href: "/components/progress-bar",
    },
    {
      title: "React Quill Editor",
      href: "/components/react-quill-editor",
    },
    {
      title: "Page Loader",
      href: "/components/page-loader",
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Navigation - hidden when printing */}
      <NonPrintArea>
        <Box
          sx={{
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
        >
          <Stack
            direction="row"
            spacing={0}
            sx={{
              px: 1.5,
              overflowX: "auto",
              maxWidth: 800,
              "&::-webkit-scrollbar": {
                height: "6px",
              },
              "&::-webkit-scrollbar-track": {
                bgcolor: "background.default",
              },
              "&::-webkit-scrollbar-thumb": {
                bgcolor: "divider",
                borderRadius: "3px",
              },
            }}
          >
            {componentPages.map((page) => {
              const isActive = pathname === page.href;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  style={{ textDecoration: "none" }}
                >
                  <Box
                    sx={{
                      px: 2,
                      py: 1.25,
                      borderBottom: isActive
                        ? "2px solid"
                        : "2px solid transparent",
                      borderColor: isActive ? "primary.main" : "transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      "&:hover": {
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <Typography
                      variant="textSmMedium"
                      sx={{
                        color: isActive ? "primary.main" : "text.primary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {page.title}
                    </Typography>
                  </Box>
                </Link>
              );
            })}
          </Stack>
        </Box>
      </NonPrintArea>

      {/* Main content - visible when printing */}
      <PrintArea>{children}</PrintArea>
    </Box>
  );
}
