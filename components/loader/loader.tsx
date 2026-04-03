"use client";
import { Box } from "@mui/material";
import Image from "next/image";

export const Loader = () => {
  return (
    <Box sx={{ width: 130, height: 130, position: "relative" }}>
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
          width: "100%",
          height: "100%",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: 130,
            height: 130,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transformOrigin: "50% 50%",
            willChange: "transform",
            animation: "rotateImage 15s linear infinite",
            "@keyframes rotateImage": {
              "0%": { transform: "rotate(0deg)" },
              "100%": { transform: "rotate(360deg)" },
            },
          }}
        >
          <Image
            src="/mainIconImage.svg"
            alt="Loading"
            width={130}
            height={130}
            priority
            style={{ display: "block", objectFit: "contain" }}
          />
        </Box>
      </Box>
    </Box>
  );
};
