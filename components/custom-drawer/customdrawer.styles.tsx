export const customDrawerStyles = {
  drawer: (zIndex?: number) => ({
    ...(zIndex && { zIndex: zIndex }),
    "& .MuiDrawer-paper": {
      borderRadius: "24px 0px 0px 24px",
    },
  }),
  mainBox: {
    width: { lg: "510px", md: "450px", sm: "300px", xs: "100vw" },
  },
  appBar: {
    backgroundColor: "white",
    color: "black",
    boxShadow: "none",
  },
  toolbar: {
    pt: "20px",
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid",
    borderColor: "grayscale.200",
    justifyContent: "space-between",
  },
  headerIconBox: {
    marginBottom: "20px",
    display: "flex",
    gap: 1,
    alignItems: "center",
  },
  closeIconBox: {
    cursor: "pointer",
  },
  closeIcon: {
    ml: "auto",
    cursor: "pointer",
    fontSize: "24px",
    color: "grayscale.400",
  },
  notificationIconButton: {
    padding: "5px",
    width: "auto",
  },
  settingsIconButton: {
    padding: "0px",
    width: "auto",
  },
  contentBox: {
    mt: 2,
  },
  footerBox: {
    backgroundColor: "#fff",
    boxShadow: "none",
  },
  footerToolbar: (footerActionText?: string) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: footerActionText ? "space-between" : "flex-end",
    gap: "16px",
    padding: "24px",
    borderTop: "1px solid",
    borderColor: "neutral.200",
  }),
  footerResetIconButton: {
    padding: "5px",
    border: "1px solid",
    borderColor: "grayscale.200",
  },
  replayIcon: {
    color: "black",
  },
  footerButtonsBox: {
    display: "flex",
    gap: "10px",
    width: "100%",
  },
  footerCancelButton: {
    width: "100%",
  },
  footerApplyButton: {
    width: "100%",
  },
};
