"use client";

import React, { useRef, useCallback } from "react";
import { InputAdornment, TextField, TextFieldProps } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { SearchPropsI } from "./interface";
import SearchIconFullIcon from "../icons/search-icon-full-icon";
import { SearchIcon } from "../icons";
// import searchIcon from  "@/components/icons/SearchIcon";
type CombinedProps = TextFieldProps & SearchPropsI;

const CommonSearch = ({
  label = "Search",
  width,
  setSearchBy = () => {},
  size,
  endIconPosition = "end",
  startIconPosition = "start",
  backgroundColor,
  startAdornment = false,
  endAdornment = false,
  minWidth = 240,
  ...rest
}: CombinedProps) => {
  const theme: any = useTheme();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const debouncedSearch = useCallback(
    (value: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setSearchBy(value);
      }, 1000);
    },
    [setSearchBy],
  );

  const handleChangeSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    debouncedSearch(value);
  };

  return (
    <TextField
      onChange={handleChangeSearch}
      placeholder={label}
      variant="outlined"
      autoComplete="off"
      sx={{
        width,
        minWidth,
        [theme.breakpoints.down("sm")]: {
          width: "100%",
        },
        "& .MuiOutlinedInput-root": {
          fontSize: "16px",
          height: size === "medium" ? "42px" : "40px",
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "grayscale.300",
          backgroundColor: backgroundColor,
          "& fieldset": {
            textAlign: "right",
            border: "none",
          },
          "&:hover": {
            borderColor: "grayscale.300",
          },
          "& .MuiInputBase-input": {
            color: "grayscale.500",
          },
          "&.Mui-focused": {
            borderColor: "grayscale.300",
            "& fieldset": {
              border: "none",
            },
          },
          "& .MuiInputBase-input::placeholder": {
            fontSize: "16px",
          },
        },
      }}
      slotProps={{
        input: {
          endAdornment: endAdornment && (
            <InputAdornment position={endIconPosition as "end" | "start"}>
              <SearchIcon
                iconColor={theme?.palette?.text?.secondary || "#757575"}
              />
            </InputAdornment>
          ),
          startAdornment: startAdornment && (
            <InputAdornment position={startIconPosition as "end" | "start"}>
              <SearchIcon
                iconColor={theme?.palette?.text?.secondary || "#757575"}
              />
            </InputAdornment>
          ),
        },
      }}
      {...rest}
    />
  );
};

export default CommonSearch;
