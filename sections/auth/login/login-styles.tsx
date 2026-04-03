import { LoginBgImg } from "@root/images";

export const loginStyles = {
  mainPage: {
    backgroundImage: `url(${LoginBgImg.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
    width: "100%",
    overflow: "auto",
  },
  leftColumn: {
    padding: { xs: 2, md: 4 },
    backgroundColor: "white",
    position: "relative",
    borderRadius: "10px",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },
  formContainer: {
    width: "100%",
    margin: "0 auto",
    maxWidth: "500px",
  },
  formWrapper: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    zIndex: 3,
    flex: 1,
  },
  header: {
    mb: 2,
  },
  userIconContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    textAlign: "center",
    gap: 1,
    mb: 4,
  },
  userAvatar: {
    width: 80,
    height: 80,
    backgroundColor: "primary.main",
    color: "white",
  },
  signInButton: {
    backgroundColor: "common.black",
    color: "white",
    padding: "12px",
    fontWeight: 600,
    textTransform: "none",
    "&:hover": {
      backgroundColor: "grey.900",
    },
    "&.Mui-disabled": {
      backgroundColor: "common.black",
      color: "white",
      opacity: 0.7,
    },
  },
  registerText: {
    color: "text.secondary",
  },
  registerLink: {
    textDecoration: "none",
    color: "primary.main",
    fontWeight: 600,
    "&:hover": {
      textDecoration: "underline",
    },
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  copyright: {
    color: "text.secondary",
  },
  footerLink: {
    textDecoration: "none",
    color: "text.secondary",
    fontSize: "0.75rem",
    "&:hover": {
      textDecoration: "underline",
      color: "primary.main",
    },
  },
};
