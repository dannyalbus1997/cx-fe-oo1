"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { CustomTypography } from "../../custom-typography";
import { BoxLayout } from "../../layouts";
import { Typography, useTheme } from "@mui/material";

const NavigationSlider = (props: any) => {
  const { slides = [], title, autoplayDelay = 3000, autoplay = true } = props;
  const theme = useTheme();
  return (
    <BoxLayout customStyles={{ position: "relative" }}>
      <style>{`
        .mySwiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background-color: ${theme.palette.grayscale[500]};
          opacity: 1;
          transition: all 0.3s ease;
          margin: 0 4px;
        }
        .mySwiper .swiper-pagination-bullet-active {
          width: 24px;
          height: 8px;
          background-color: ${theme.palette.common.white};
          border-radius: 4px;
          transition: all 0.3s ease;
        }
      `}</style>
      {!!title && (
        <BoxLayout customStyles={{ mb: 2 }}>
          <Typography variant="2xl">{title}</Typography>
        </BoxLayout>
      )}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active",
        }}
        autoplay={
          autoplay
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
              }
            : false
        }
        loop={true}
        className="mySwiper"
        style={{
          paddingBottom: "40px",
        }}
      >
        {slides?.map((slide: any, index: number) => (
          <SwiperSlide key={slide._id || slide.id || index}>
            {typeof slide.component === "function" ? (
              <slide.component {...slide.componentProps} />
            ) : (
              slide.component
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </BoxLayout>
  );
};

export default NavigationSlider;
