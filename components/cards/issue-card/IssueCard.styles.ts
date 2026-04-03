export const issueCardStyles = {
  cardStyle: (sx?: any) => ({
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    gap: "10px",
    width: "100%",
    height: "100%",
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid",
    borderColor: "grey.900",
    boxShadow: "none",
    ...sx,
  }),

  topContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    width: "100%",
  },

  titleRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleIconWrapper: {
    display: "flex",
    alignItems: "center",
    gap: 1.3,
    flexWrap: "wrap",
  },

  iconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "primary.200",
    padding: "7px",
    borderRadius: "50%",
  },

  cardContent: {
    "&:last-child": {
      paddingBottom: 0,
      padding: "0px 5px",
    },
  },

  titleText: {
    whiteSpace: "pre-line",
    fontWeight: 600,
    color: "grey.400",
  },

  midContainer: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    mt: 2.3,
  },

  midInnerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },

  countAndLocationRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },

  countBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "common.mainBg",
    padding: "0px 7px",
    borderRadius: "7px",
  },

  dateBox: {
    display: "flex",
    alignItems: "end",
    justifyContent: "end",
  },

  locationBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid",
    borderColor: "common.mainBg",
    padding: "0px 7px",
    borderRadius: "7px",
  },

  bottomRow: {
    mt: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    flexWrap: "wrap",
    width: "100%",
  },

  taskType: {
    textTransform: "capitalize",
  },
};
