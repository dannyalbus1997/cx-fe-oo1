export const buttonGroupsStyles = {
  buttonGroup: {
    border: "none",
    borderColor: "transparent",
    backgroundColor: "common.lightBlueBgChips",
    color: "common.lightBlue",
    fontWeight: 500,
    "&:hover": {
      backgroundColor: "common.lightBlueBgChips",
    },
  },
  button: ({ selected, type }: { selected: string; type: string }) => ({
    border: selected === type ? `2px solid !important` : "none",
    borderColor: selected === type ? "common.lightBlue" : "transparent",
    backgroundColor:
      selected === type ? "common.white" : "common.lightBlueBgChips",
    color: "common.lightBlue",
    fontWeight: selected === type ? "bolder !important" : 500,
    boxShadow: selected === type ? 42 : "none",
    mx: 2,
  }),
};
