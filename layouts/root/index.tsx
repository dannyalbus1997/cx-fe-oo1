"use client";

//types
import type { Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
// @mui
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@root/theme";
import { NextAppDirEmotionCacheProvider } from "tss-react/next/appDir";

//redux
import { Persistor, Store } from "@root/store";
import { Provider as ReduxProvider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

// mui x

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Head from "next/head";

import MetaTagImage from "./meta-logo.png";
import { Toaster } from "@root/components";
import { AuthInitializer } from "@root/hoc/with-auth-initializer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout(props: LayoutProps): React.ReactNode {
  const { children } = props;
  const theme: Theme = createTheme();

  return (
    <NextAppDirEmotionCacheProvider options={{ key: "css" }}>
      <ReduxProvider store={Store}>
        <PersistGate loading={null} persistor={Persistor}>
          <ThemeProvider theme={theme}>
            <Head>
              <meta property="og:image" content={MetaTagImage.src} />
            </Head>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <CssBaseline />
              <ThemeProvider theme={theme}>
                <AuthInitializer>{children}</AuthInitializer>
                <Toaster />
              </ThemeProvider>
            </LocalizationProvider>
          </ThemeProvider>
        </PersistGate>
      </ReduxProvider>
    </NextAppDirEmotionCacheProvider>
  );
}
