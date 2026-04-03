import { Box, Typography } from "@mui/material";
import * as Yup from "yup";

export const resetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
      "Password must contain at least one special character",
    )
    .test(
      "no-period",
      "Password cannot include a period",
      (value) => !value?.includes("."),
    ),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export const resetPasswordSlidesData = [
  {
    id: "slide-1",
    component: (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          maxWidth: "566px",
          margin: "0 auto",
          p: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 2, color: "white", fontWeight: 600 }}
        >
          Bring your treasury and crypto rails together with Cosmonyx.
        </Typography>
        <Typography variant="body1" sx={{ color: "white", opacity: 0.9 }}>
          One secure, compliant hub for institutional payments, FX and digital
          assets – built for scaling businesses.
        </Typography>
      </Box>
    ),
  },
  {
    id: "slide-2",
    component: (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          p: 3,
          maxWidth: "566px",
          margin: "0 auto",
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 2, color: "white", fontWeight: 600 }}
        >
          Power your payments and digital asset operations in one place.
        </Typography>
        <Typography variant="body1" sx={{ color: "white", opacity: 0.9 }}>
          A compliant, enterprise-ready platform for seamless treasury,
          settlement and asset management.
        </Typography>
      </Box>
    ),
  },
  {
    id: "slide-3",
    component: (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          maxWidth: "566px",
          margin: "0 auto",
          p: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 2, color: "white", fontWeight: 600 }}
        >
          Where traditional finance meets digital asset innovation.{" "}
        </Typography>
        <Typography variant="body1" sx={{ color: "white", opacity: 0.9 }}>
          Cosmonyx gives your business a unified, compliant environment for
          managing payments and multi-asset flows.
        </Typography>
      </Box>
    ),
  },
];
