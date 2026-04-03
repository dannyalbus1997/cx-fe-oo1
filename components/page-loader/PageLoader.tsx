"use client";

import React from "react";
import { Box, keyframes, styled } from "@mui/material";

// Keyframe animations
const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 0.8;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.02);
  }
`;

const glowPulse = keyframes`
  0%, 100% {
    opacity: 0.6;
    filter: blur(60px);
  }
  50% {
    opacity: 0.9;
    filter: blur(80px);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

// Styled components
const LoaderContainer = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  pointerEvents: "none",
  zIndex: 1000,
});

const GlowEffect = styled(Box)({
  position: "absolute",
  width: "200px",
  height: "200px",
  borderRadius: "50%",
  background:
    "radial-gradient(ellipse at center, rgba(180, 50, 100, 0.25) 0%, rgba(60, 60, 180, 0.15) 50%, transparent 70%)",
  animation: `${glowPulse} 3s ease-in-out infinite`,
});

const LogoWrapper = styled(Box)({
  position: "relative",
  width: "120px",
  height: "120px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const PageLoader = () => {
  return (
    <LoaderContainer>
      {/* Background glow effects */}
      <GlowEffect
        sx={{ left: "50%", top: "50%", transform: "translate(-70%, -50%)" }}
      />
      <GlowEffect
        sx={{
          left: "50%",
          top: "50%",
          transform: "translate(-30%, -50%)",
          background:
            "radial-gradient(ellipse at center, rgba(60, 80, 180, 0.25) 0%, rgba(100, 50, 150, 0.1) 50%, transparent 70%)",
        }}
      />

      <LogoWrapper>
        {/* Geometric Sphere SVG - Flower of Life Pattern */}
        <Box
          component="svg"
          viewBox="0 0 200 200"
          sx={{
            width: "100%",
            height: "100%",
            animation: `${rotate} 10s linear infinite`,
            filter: "drop-shadow(0 0 20px rgba(100, 100, 150, 0.3))",
          }}
        >
          <defs>
            {/* Gradient for 3D metallic effect */}
            <linearGradient
              id="metalGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#4a4a5a" />
              <stop offset="30%" stopColor="#2a2a35" />
              <stop offset="50%" stopColor="#3a3a4a" />
              <stop offset="70%" stopColor="#252530" />
              <stop offset="100%" stopColor="#1a1a25" />
            </linearGradient>

            <linearGradient
              id="highlightGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#6a6a7a" />
              <stop offset="50%" stopColor="#4a4a5a" />
              <stop offset="100%" stopColor="#3a3a4a" />
            </linearGradient>

            <linearGradient
              id="innerGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#35354a" />
              <stop offset="100%" stopColor="#1f1f2e" />
            </linearGradient>

            {/* Filter for depth */}
            <filter
              id="innerShadow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
              <feOffset in="blur" dx="1" dy="1" result="offsetBlur" />
              <feComposite
                in="SourceGraphic"
                in2="offsetBlur"
                operator="over"
              />
            </filter>
          </defs>

          {/* Outer circle base */}
          <circle
            cx="100"
            cy="100"
            r="85"
            fill="#15151f"
            stroke="#2a2a3a"
            strokeWidth="3"
          />

          {/* Main geometric pattern - 6 petal flower */}
          <g transform="translate(100, 100)">
            {/* 6 Outer Petals */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <g key={`petal-${i}`} transform={`rotate(${angle})`}>
                {/* Petal shape */}
                <path
                  d="M 0,-75 
                     C 25,-60 35,-35 35,-10
                     C 35,15 25,35 0,45
                     C -25,35 -35,15 -35,-10
                     C -35,-35 -25,-60 0,-75"
                  fill="url(#metalGradient)"
                  stroke="#3a3a4a"
                  strokeWidth="2"
                />
                {/* Inner petal highlight */}
                <path
                  d="M 0,-65 
                     C 18,-52 25,-30 25,-10
                     C 25,10 18,25 0,35
                     C -18,25 -25,10 -25,-10
                     C -25,-30 -18,-52 0,-65"
                  fill="url(#innerGradient)"
                  stroke="#2a2a3a"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Diamond shapes between petals */}
            {[30, 90, 150, 210, 270, 330].map((angle, i) => (
              <g key={`diamond-${i}`} transform={`rotate(${angle})`}>
                <path
                  d="M 0,-70 L 15,-45 L 0,-20 L -15,-45 Z"
                  fill="url(#highlightGradient)"
                  stroke="#4a4a5a"
                  strokeWidth="1.5"
                />
                {/* Inner diamond cutout effect */}
                <path
                  d="M 0,-60 L 8,-45 L 0,-30 L -8,-45 Z"
                  fill="#0d0d15"
                  stroke="#2a2a3a"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Inner flower ring */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <g key={`inner-petal-${i}`} transform={`rotate(${angle})`}>
                <ellipse
                  cx="0"
                  cy="-30"
                  rx="12"
                  ry="20"
                  fill="url(#metalGradient)"
                  stroke="#3a3a4a"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Center circle with dot */}
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="url(#metalGradient)"
              stroke="#4a4a5a"
              strokeWidth="2"
            />
            <circle
              cx="0"
              cy="0"
              r="8"
              fill="#0d0d15"
              stroke="#2a2a3a"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="0" r="3" fill="#3a3a4a" />
          </g>

          {/* Outer ring with subtle segments */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#2a2a3a"
            strokeWidth="4"
          />
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="#1a1a25"
            strokeWidth="1"
          />
        </Box>

        {/* Rotating outer ring for loading effect */}
        <Box
          component="svg"
          viewBox="0 0 220 220"
          sx={{
            position: "absolute",
            width: "110%",
            height: "110%",
            animation: `${rotate} 8s linear infinite`,
          }}
        >
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgba(180, 80, 130, 0.6)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <circle
            cx="110"
            cy="110"
            r="105"
            fill="none"
            stroke="url(#ringGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="100 560"
          />
        </Box>

        {/* Secondary rotating ring */}
        <Box
          component="svg"
          viewBox="0 0 240 240"
          sx={{
            position: "absolute",
            width: "120%",
            height: "120%",
            animation: `${rotate} 12s linear infinite reverse`,
          }}
        >
          <defs>
            <linearGradient
              id="ringGradient2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgba(80, 100, 180, 0.5)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <circle
            cx="120"
            cy="120"
            r="115"
            fill="none"
            stroke="url(#ringGradient2)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="80 640"
          />
        </Box>
      </LogoWrapper>

      {/* Loading text */}
      <Box
        sx={{
          marginTop: "16px",
          textAlign: "center",
        }}
      >
        <Box
          component="span"
          sx={{
             
            fontSize: "12px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            background: "linear-gradient(90deg, #4a4a6a, #8a7a9a, #4a4a6a)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: `${shimmer} 3s linear infinite`,
          }}
        >
          Loading
        </Box>
      </Box>
    </LoaderContainer>
  );
};

export default PageLoader;
