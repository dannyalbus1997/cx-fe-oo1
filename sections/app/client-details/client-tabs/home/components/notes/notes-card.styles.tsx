export const notesCardStyles = {
  container: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.4,
      ease: "easeOut"
    },
    whileHover: {
      scale: 1.01,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  },

  card: {
    width: "100%",
    bgcolor: "common.white",
    transition: "box-shadow 0.3s ease",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    "&:hover": {
      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
    },
  },

  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

