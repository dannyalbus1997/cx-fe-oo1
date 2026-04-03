import { styled, Switch } from "@mui/material";

export const Toggle = styled(Switch)(({ theme }) => ({
  width: 48,
  height: 26,
  padding: 0,
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    transition: theme.transitions.create(["background-color"], {
      duration: 300,
    }),
    backgroundColor: "#D0D0E8", // Light lavender/pale blue for OFF state
    opacity: 1,
  },
  "& .MuiSwitch-thumb": {
    width: 22,
    height: 22,
    boxSizing: "border-box",
    backgroundColor: theme.palette.common.white,
    boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& .MuiSvgIcon-root": {
      color: "#9A9AC8", // Darker lavender for minus icon in OFF state
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: "2px",
    margin: "0px",
    left: "4px",
    background: "white",
    top: "4px",
    "&:hover": {
      backgroundColor: "rgb(255, 255, 255)",
    },
    "&.Mui-checked": {
      transform: "translateX(22px)",
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.primary.main, // Dark indigo/deep blue for ON state
        opacity: 1,
      },
      "& .MuiSwitch-thumb": {
        "& .MuiSvgIcon-root": {
          color: theme.palette.primary.main, // Dark indigo for checkmark icon in ON state
        },
      },
      // Prevent background color change on hover when checked
      "&:hover": {
        backgroundColor: "white",
      },
    },
    "&.Mui-disabled": {
      "& + .MuiSwitch-track": {
        opacity: 0.5,
        backgroundColor: theme.palette.grey[300],
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: theme.palette.grey[400],
      },
    },
  },
}));
