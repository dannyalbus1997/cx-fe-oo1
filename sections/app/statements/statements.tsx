"use client";

import {
  Box,
  Card,
  FormControl,
  Grid2,
  MenuItem,
  Select,
  SvgIcon,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import { Button, FormProvider, RhfDatePicker } from "@root/components";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLazyGetAccountsDropdownQuery } from "@root/services/app/common/global-dropdowns";
import { PERIOD_OPTIONS } from "./statements-data";
import type { Account } from "./statements-interface";
import useStatements from "./use-statements";

const AngleDownSmallIcon = () => (
  <SvgIcon
    sx={{
      width: "7.33px",
      height: "4px",
      color: "#000000",
      opacity: 1,
      fontSize: "inherit",
    }}
  >
    <svg
      width="7.33"
      height="4"
      viewBox="0 0 7.33 4"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.666667 0L3.66667 3L6.66667 0"
        stroke="#000000"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </SvgIcon>
);

const Statements = () => {
  const theme = useTheme();
  const selectRef = useRef<HTMLDivElement>(null);
  const [selectWidth, setSelectWidth] = useState<number>(768);
  const {
    selectedAccount,
    setSelectedAccount,
    open,
    setOpen,
    setPeriodAndDates,
    methods,
    accountError,
    dateRangeError,
    handleGenerateStatement,
  } = useStatements();

  const [fetchAccounts, { data: accountsData = [], isLoading: isLoadingAccounts }] =
    useLazyGetAccountsDropdownQuery();

  const accounts: Account[] = (accountsData ?? []).map((r) => ({
    id: r.id,
    value: r.id,
    label: `${r.internalAccountId} - ${r.friendlyName} - ${r.currencyCode}`,
  }));

  // Update select width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (selectRef.current) {
        setSelectWidth(selectRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Helper function to get account display value (handles both string and object formats)
  const getAccountValue = (account: string | Account) => {
    if (typeof account === "string") return account;
    return (
      account?.id ||
      account?.value ||
      account?.accountNumber ||
      account?.name ||
      ""
    );
  };

  // Helper function to get account display text
  const getAccountLabel = (account: string | Account) => {
    if (typeof account === "string") return account;
    return (
      account?.label ||
      account?.displayName ||
      account?.name ||
      `${account?.accountNumber || ""} - ${account?.type || ""} - ${account?.currency || ""}`.trim() ||
      ""
    );
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      sx={{
        width: "100%",
        borderRadius: "16px",
        gap: "32px",
        opacity: "1",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#FFFFFF",
        marginTop: "16px",
      }}
    >
      <Typography
        component={motion.span}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        variant="xsBold"
        color="grayscale.950"
      >
        Generate Your Statement
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Typography variant="textSmMedium" color="grayscale.700">
          Select Account
        </Typography>

        <FormControl
          ref={selectRef}
          sx={{ width: { xs: "100%", sm: "100%", md: 768 } }}
        >
          <Select
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            onOpen={() => {
              setOpen(true);
              // Update width when opening
              if (selectRef.current) {
                setSelectWidth(selectRef.current.offsetWidth);
              }
              // Fetch accounts when dropdown opens (RTK Query handles caching)
              fetchAccounts({
                limit: 100,
                offset: 0,
                meta: true,
              });
            }}
            onClose={() => setOpen(false)}
            open={open}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Box component="span" sx={{ variant: "textSm" , color: theme.palette.grayscale[500] }}>
                    Select account
                  </Box>
                );
              }
              // Handle both string and object formats
              const selectedAccountItem = accounts?.find(
                (acc) => getAccountValue(acc) === selected
              );
              return getAccountLabel(selectedAccountItem || selected);
            }}
            
            sx={{
              width: "100%",
              height: 40,
              borderRadius: "10px",
              gap: "10px",
              opacity: 1,
              backgroundColor: "#FFFFFF",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: theme.palette.grayscale[300],
              paddingTop: "16px",
              paddingRight: "12px",
              paddingBottom: "16px",
              paddingLeft: "12px",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "24px",
              letterSpacing: "0%",
              color: selectedAccount
                ? theme.palette.grayscale[500]
                : theme.palette.grayscale[900],
              "& .MuiSelect-select": {
                padding: 0,
                display: "flex",
                alignItems: "center",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderWidth: "1px",
                borderColor: theme.palette.grayscale[300],
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: theme.palette.grayscale[300],
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderWidth: "1px",
                borderColor: theme.palette.grayscale[300],
              },
              "& .MuiSelect-icon": {
                width: "7.33px",
                height: "4px",
                color: "#000000",
                opacity: 1,
                right: "12px",
                top: "calc(50% - 2px)",
              },
            }}
            IconComponent={AngleDownSmallIcon}
            MenuProps={{
              PaperProps: {
                sx: {
                  width: selectWidth,
                  maxWidth: {
                    xs: "calc(100vw - 32px)",
                    sm: "calc(100vw - 32px)",
                    md: "none",
                  },
                  maxHeight: 104,
                  borderRadius: "8px",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "rgba(0, 0, 0, 0.23)",
                  padding: "16px",
                  gap: "8px",
                  opacity: 1,
                  mt: "4px",
                  "&::-webkit-scrollbar": {
                    display: "none",
                    width: 0,
                  },
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  "& .MuiList-root": {
                    "&::-webkit-scrollbar": {
                      display: "none",
                      width: 0,
                    },
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  },
                },
              },
            }}
          >
            {isLoadingAccounts ? (
              <MenuItem disabled sx={{ justifyContent: "center" }}>
                Loading accounts...
              </MenuItem>
            ) : accounts.length === 0 ? (
              <MenuItem disabled sx={{ justifyContent: "center" }}>
                No accounts found
              </MenuItem>
            ) : (
              accounts.map((account, index) => {
                const accountValue = getAccountValue(account);
                const accountLabel = getAccountLabel(account);
                const accountKey =
                  typeof account === "string"
                    ? account
                    : (account?.id ?? account?.value ?? `account-${index}`);

                if (!accountValue && !accountLabel) return null;

                return (
                  <MenuItem
                    key={accountKey}
                    value={accountValue}
                    sx={{
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: "24px",
                      letterSpacing: "0%",
                      color: theme.palette.grayscale[900],
                      verticalAlign: "middle",
                      padding: "8px 0",
                    }}
                  >
                    {accountLabel}
                  </MenuItem>
                );
              })
            )}
          </Select>
          {accountError && (
            <Typography
              variant="caption"
              sx={{
                color: theme.palette.error.main,
                mt: 0.75,
                display: "block",
              }}
            >
              {accountError}
            </Typography>
          )}
        </FormControl>
      </Box>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
      >
        <Typography
          sx={{
            fontWeight: theme.typography.fontWeightMedium,
            fontSize: "14px",
            lineHeight: "140%",
            letterSpacing: "-0.02em",
            color: theme.palette.grayscale[700],
          }}
        >
          Generate for:
        </Typography>
        <Grid2 container spacing={2}>
          {PERIOD_OPTIONS?.map((period: any, index: number) => (
            <Grid2
              key={period.value}
              size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}
              sx={{
                display: "flex",
                minWidth: 0,
              }}
            >
              <Card
                component={motion.div}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.4 + index * 0.05,
                  ease: "easeOut",
                }}
                onClick={() => setPeriodAndDates(period.value)}
                sx={{
                  width: "100%",
                  height: "54px",
                  gap: "16px",
                  borderRadius: "10px",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: theme.palette.grayscale[300],
                  paddingTop: "17px",
                  paddingRight: "12px",
                  paddingBottom: "17px",
                  paddingLeft: "12px",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: theme.palette.common.white,
                    borderColor: theme.palette.grayscale[300],
                  },
                }}
              >
                <Image
                  src={period.icon}
                  alt={period.label}
                  width={20}
                  height={20}
                  style={{ marginRight: "8px", flexShrink: 0 }}
                />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "140%",
                    letterSpacing: "-0.02em",
                    textAlign: "center",
                    color: "#070C0A",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {period.label}
                </Typography>
              </Card>
            </Grid2>
          ))}
        </Grid2>
      </Box>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
        sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: "140%",
            letterSpacing: "-2%",
            color: theme.palette.grayscale[400],
          }}
        >
          Or select custom period:
        </Typography>
        <FormProvider methods={methods}>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12, sm: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
              >
                <RhfDatePicker
                  name="startDate"
                  label="Start Date"
                  fullWidth
                  size="small"
                />
              </motion.div>
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.65, ease: "easeOut" }}
              >
                <RhfDatePicker
                  name="endDate"
                  label="End Date"
                  fullWidth
                  size="small"
                />
              </motion.div>
            </Grid2>
          </Grid2>
        </FormProvider>
        {dateRangeError && (
          <Typography
            variant="caption"
            sx={{
              color: theme.palette.error.main,
              mt: 0.5,
              display: "block",
            }}
          >
            {dateRangeError}
          </Typography>
        )}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.7, ease: "easeOut" }}
          >
            <Button
              variant="contained"
              size="medium"
              capitalize
              onClick={handleGenerateStatement}
            >
              Generate Statement
            </Button>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default Statements;
