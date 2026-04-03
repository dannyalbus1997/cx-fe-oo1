export const timerDisplayStyles = {
  container: (customStyles: any) => ({
    gap: 2,
    mb: 2,
    borderBottom: 1,
    borderColor: "primary.main",
    pb: 1,
    ...(customStyles as any),
  }),
};

export default timerDisplayStyles;
