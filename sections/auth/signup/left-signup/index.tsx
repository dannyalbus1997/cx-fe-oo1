"use client";
import React from "react";
import { Box, Typography, Grid2 } from "@mui/material";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { CSBackgroundImage } from "@root/images";
import { textSlides } from  "../signup-data";

export default function LeftSignup() {
  return (
    <Grid2
      size={{ xs: 0, sm: 0, md: 5 }}
      sx={{
        position: "relative",
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "center",
        p: { xs: 3, lg: 6 },
        overflow: "hidden",
        mt: { xs: 0, lg: 6 },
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
          maxWidth: { xs: 300, lg: 500 },
        }}
      >
        <Box
          sx={{
            "& .swiper": {
              width: "100%",
              height: "auto",
            },
            "& .swiper-slide": {
              opacity: 0,
              transition: "opacity 1s ease-in-out",
            },
            "& .swiper-slide-active": {
              opacity: 1,
            },
            "& .swiper-slide-prev, & .swiper-slide-next": {
              opacity: 0,
            },
            "& .swiper-pagination": {
              position: "relative",
              bottom: "auto",
              top: "auto",
              marginTop: 3,
              display: "flex",
              justifyContent: "center",
              gap: 1,
            },
            "& .swiper-pagination-bullet": {
              width: 8,
              height: 8,
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              opacity: 1,
              transition: "all 0.3s ease",
            },
            "& .swiper-pagination-bullet-active": {
              backgroundColor: "white",
              width: 24,
              borderRadius: 4,
            },
          }}
        >
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            fadeEffect={{
              crossFade: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: false,
            }}
            loop={true}
            speed={1000}
            allowTouchMove={false}
            style={{
              width: "100%",
              height: "auto",
            }}
          >
            {textSlides.map((slide: any, index: number) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    mb: { xs: 2, lg: 4 },
                  }}
                >
                  <Typography
                    variant="smMedium"
                    color="white"
                    textAlign="center"
                    // sx={{
                    //   typography: { xs: "textXsMedium", lg: "smMedium" }
                    // }}
                  >
                    {slide.headline}
                  </Typography>
                  <Typography
                    variant="textMdMedium"
                    color="white"
                    textAlign="center"
                    // sx={{
                    //   typography: { xs: "textXsMedium", lg: "textMdMedium" }
                    // }}
                  >
                    {slide.description}
                  </Typography>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

        <Box
          sx={{
            width: 300,
            height: 300,
            mx: "auto",
            mt: 6,
            position: "relative",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              background:
                "radial-gradient(circle at 30% 50%, #FA4F7A 0%, #8338ec 50%, #3a86ff 100%)",
              borderRadius: "50%",
              filter: "blur(40px)",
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
                background:
                  "radial-gradient(circle at 30% 50%, #FA4F7A 0%, rgba(131, 56, 236, 0.6) 50%, rgba(58, 134, 255, 0.8) 100%)",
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
              width: 300,
              height: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 300,
                height: 300,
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
                width={300}
                height={300}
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
  );
}
