"use client";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";
import * as Icons from "@root/components";
import { CommonCard } from "@root/components";
import { copyToClipboard } from "@root/utils/helper/qr-code";
import React, { useMemo, useState } from "react";

// Extract all icon names and components from the Icons object
// Filter to only include icon components (ending with 'Icon' or 'TitleText')
const iconEntries = Object.entries(Icons)
  .filter(([name, component]) => {
    // Only include if it ends with 'Icon' or is 'TitleText', and is a valid React component
    return (
      (name.endsWith("Icon") || name === "TitleText") &&
      typeof component === "function"
    );
  })
  .map(
    ([name, component]) =>
      [name, component] as [string, React.ComponentType<any>],
  );

// Sort icons alphabetically by name
iconEntries.sort(([a], [b]) => a.localeCompare(b));

export default function IconsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter icons based on search query
  const filteredIcons = useMemo(() => {
    if (!searchQuery.trim()) {
      return iconEntries;
    }
    const query = searchQuery.toLowerCase();
    return iconEntries.filter(([iconName]) =>
      iconName.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  // Generate code snippet for an icon
  const getIconCode = (iconName: string) => {
    return `import { ${iconName} } from '@root/components';

<${iconName} width="24px" height="24px" iconColor="common.comet" />`;
  };

  const handleCopyCode = (iconName: string) => {
    const code = getIconCode(iconName);
    copyToClipboard(code);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        Icons Library
      </Typography>

      {/* Usage Instructions */}
      <CommonCard customStyles={{ mb: 4, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          How to Use Icons
        </Typography>
        <Stack spacing={2}>
          <Box>
            <Typography
              variant="textSmBold"
              sx={{ mb: 1.5, fontSize: "1.125rem", fontWeight: 600 }}
            >
              1. Import the icon:
            </Typography>
            <Paper
              sx={{
                p: 2.5,
                bgcolor: "grey.100",
               
                fontSize: "1.125rem",
                lineHeight: 1.6,
                overflow: "auto",
              }}
            >
              {`import { IconName } from '@root/components';`}
            </Paper>
          </Box>
          <Box>
            <Typography
              variant="textSmBold"
              sx={{ mb: 1.5, fontSize: "1.125rem", fontWeight: 600 }}
            >
              2. Use the icon component:
            </Typography>
            <Paper
              sx={{
                p: 2.5,
                bgcolor: "grey.100",
               
                fontSize: "1.125rem",
                lineHeight: 1.6,
                overflow: "auto",
              }}
            >
              {`<IconName width="24px" height="24px" iconColor="primary.500" />`}
            </Paper>
          </Box>
        </Stack>
      </CommonCard>

      {/* Search Bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search icons by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{ fontSize: "20px", color: "text.secondary" }}
                />
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: "background.paper",
            },
          }}
        />
      </Box>

      {/* Icons Grid */}
      <Box>
        <Typography
          variant="textMd"
          sx={{
            mb: 2,
            color: "text.secondary",
            fontSize: "1rem",
            fontWeight: 500,
          }}
        >
          {searchQuery
            ? `Found ${filteredIcons.length} of ${iconEntries.length} icons`
            : `All Available Icons (${iconEntries.length} icons)`}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(4, 1fr)",
              lg: "repeat(5, 1fr)",
              xl: "repeat(6, 1fr)",
            },
            gap: 1,
          }}
        >
          {filteredIcons.length > 0 ? (
            filteredIcons.map(([iconName, IconComponent]) => {
              const Icon = IconComponent as React.ComponentType<any>;
              return (
                <CommonCard
                  key={iconName}
                  customStyles={{
                    p: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "120px",
                    position: "relative",
                    transition: "all 0.2s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: 4,
                      "& .copy-button": {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  {/* Copy Button */}
                  <Tooltip title="Copy code">
                    <IconButton
                      className="copy-button"
                      onClick={() => handleCopyCode(iconName)}
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        opacity: 0,
                        transition: "opacity 0.2s",
                        bgcolor: "background.paper",
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                      size="small"
                    >
                      <ContentCopyIcon sx={{ fontSize: "16px" }} />
                    </IconButton>
                  </Tooltip>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 1,
                      minHeight: "48px",
                    }}
                  >
                    <Icon width="32px" height="32px" />
                  </Box>
                  <Typography
                    variant="textSm"
                    sx={{
                      textAlign: "center",
                      wordBreak: "break-word",
                      color: "text.primary",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    {iconName}
                  </Typography>
                  {/* Code Preview */}
                  <Paper
                    sx={{
                      mt: 1,
                      p: 1,
                      bgcolor: "grey.50",
                     
                      fontSize: "0.8rem",
                      width: "100%",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      display: "none",
                      "@media (min-width: 600px)": {
                        display: "block",
                      },
                    }}
                  >
                    {`<${iconName} />`}
                  </Paper>
                </CommonCard>
              );
            })
          ) : (
            <Box
              sx={{
                gridColumn: "1 / -1",
                textAlign: "center",
                py: 4,
                color: "text.secondary",
              }}
            >
              <Typography
                variant="textMd"
                sx={{ fontSize: "1rem", fontWeight: 500 }}
              >
                No icons found matching "{searchQuery}"
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
