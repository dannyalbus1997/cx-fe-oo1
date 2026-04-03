"use client";
import { BoxLayout, NavigationSlider, StackLayout } from "@root/components";
import { Box, Grid2, Typography } from "@mui/material";

import {
  BackgroundImage,
  CSBackgroundImage,
  MainCosmonyxLogo,
} from "@root/images";
import Image from "next/image";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { loginSlidesData } from "@root/sections/auth/login/login.data";
import { loginStyles } from "@root/sections/auth/login/login-styles";
import Link from "next/link";
import { Link as MuiLink } from "@mui/material";
import { paths } from "@root/path";

function NewAuthPagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <BoxLayout>
      <Box
        sx={{
          height: "100vh",
          backgroundColor: "primary.main",
          backgroundImage: `url(${BackgroundImage.src || BackgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          padding: 2,
          overflow: "hidden",
        }}
      >
        <Grid2 container>
          <Grid2
            size={{ xs: 0, sm: 0, md: 7 }}
            sx={{
              position: "relative",
              display: { xs: "none", md: "flex" },
              flexDirection: "column",
              justifyContent: "start",
              alignItems: "center",
              overflow: "hidden",
              "@media (max-width: 899px)": {
                display: "none !important",
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundSize: "50px 50px",
                opacity: 0.5,
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                maxWidth: { xs: 300, md: 500, lg: 600 },
              }}
            >
              <NavigationSlider
                slides={loginSlidesData}
                autoplay={true}
                autoplayDelay={4000}
              />

              <Box
                sx={{
                  width: 400,
                  height: 400,
                  mx: "auto",
                  mt: 4,
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    background: `
                  radial-gradient(circle at 0% 0%, #FA4F7A 0%, rgba(184,63,65,0) 50%),
                  radial-gradient(circle at 20% 75%, #584FDD 58%, rgba(71,63,184,0) 100%)
                `,
                    filter: "blur(18px)",
                    borderRadius: "50%",
                    opacity: 0.6,
                    position: "absolute",
                    top: 0,
                    left: 0,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "80%",
                      height: "80%",
                      background: `
                  radial-gradient(circle at 0% 0%, #FA4F7A 0%, rgba(184,63,65,0) 50%),
                  radial-gradient(circle at 20% 75%, #584FDD 58%, rgba(71,63,184,0) 100%)
                `,
                      filter: "blur(18px)",
                      borderRadius: "50%",
                    },
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 2,
                    width: 400,
                    height: 400,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: 400,
                      height: 400,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      animation: "rotateImage 15s linear infinite",
                      "@keyframes rotateImage": {
                        "0%": {
                          transform: "rotate(0deg)",
                        },
                        "100%": {
                          transform: "rotate(360deg)",
                        },
                      },
                    }}
                  >
                    <Image
                      src={CSBackgroundImage.src}
                      alt="CSBackground"
                      width={400}
                      height={400}
                      style={{
                        display: "block",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid2>

          <Grid2
            size={{ xs: 12, md: 5 }}
            sx={{
              background: "white",
              display: "flex",
              flexDirection: "column",
              height: "calc(100vh - 32px)",
              maxHeight: "calc(100vh - 32px)",
              borderRadius: "16px",
              overflow: "hidden",
              p: "24px",
              justifyContent: "space-between",
            }}
          >
            <BoxLayout customStyles={loginStyles.header}>
              <Image
                src={MainCosmonyxLogo.src}
                alt="Cosmonyx Logo"
                width={195}
                height={43}
                style={{ objectFit: "contain" }}
              />
            </BoxLayout>
            <Box
              sx={{
                flex: 1,
                overflow: "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                minHeight: 0,
              }}
            >
              {children}
            </Box>
            <BoxLayout customStyles={loginStyles.footer}>
              <Typography variant="textSm" sx={loginStyles.copyright}>
                ©2026 Cosmonyx. All rights reserved.
              </Typography>
              <StackLayout direction="row" spacing={"10px"}>
                <MuiLink
                  component={Link}
                  href={paths.termsAndConditions}
                  sx={loginStyles.footerLink}
                >
                  <Typography variant="textSm" style={{ marginRight: "8px" }}>
                    {" "}
                    Terms & Conditions
                  </Typography>
                </MuiLink>

                <Box
                  sx={{
                    width: "2px",
                    height: "20px",
                    backgroundColor: "divider",
                  }}
                />

                <MuiLink
                  component={Link}
                  href={paths.privacyPolicy}
                  sx={loginStyles.footerLink}
                >
                  <Typography variant="textSm">Privacy Policy</Typography>
                </MuiLink>
              </StackLayout>
            </BoxLayout>
          </Grid2>
        </Grid2>
      </Box>
    </BoxLayout>
  );
}

export default NewAuthPagesLayout;
