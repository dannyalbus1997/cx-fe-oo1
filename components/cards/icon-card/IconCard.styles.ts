export const iconCardStyles = {
  card: {
    display: "flex",
    flexGrow: 1,
    alignItems: "center",
    flexWrap: "wrap",
    padding: "16px",
    gap: "5px",
    borderRadius: "8px",
    border: "1px solid",
    borderColor: "grey.900",
    backgroundColor: "common.white",
    boxShadow: "none",
  },
  cardHeaderBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flexBasis: 1,
    gap: "5px",
  },
  bookmarkIcon: {
    width: "28px",
    height: "28px",
    color: " warning.dark",
  },
  emptyBookmarkBox: {
    width: "28px",
    height: "28px",
  },
  avatarBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "grey.800",
    padding: "7px",
    borderRadius: "50%",
  },
  cardContent: {
    "&:last-child": {
      paddingBottom: 0,
      padding: "0px 5px",
    },
  },
  contentText: {
    whiteSpace: "pre-line",
    fontSize: "13px",
    fontWeight: 600,
    color: "grey.400",
  },
};
