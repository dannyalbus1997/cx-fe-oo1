import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { useTheme } from "@mui/material/styles";
import { alpha } from "@mui/system/colorManipulator";
import { Toaster as HotToaster } from "react-hot-toast";

export function Toaster(): JSX.Element {
  const {
    palette: { common, neutral,success,error },
  } = useTheme();

  return (
    <HotToaster
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        duration: 5000,
        success: {
          icon: <CheckCircleIcon sx={{ color: common.white }} />,
          style: {
            background: success[500],
            borderRadius: "16px",
            fontSize: "13px",
          },
        },
        error: {
          icon: <ErrorIcon sx={{ color: common.white }} />,
          style: {
            background: error[500],
            fontSize: "13px",
            borderRadius: "16px",
          },
        },
        style: {
          borderRadius: "16px",
          background: alpha(neutral[900], 0.8),
          color: common.white,
          boxShadow: `0px 6px 20px 0px ${alpha(common.black, 0.3)}`,
          padding: "12px 16px 12px 16px",
          fontSize: "16px",
          fontWeight: 600,
          wordBreak: "break-word",
          overflow: "auto",
        },
      }}
    />
  );
}
