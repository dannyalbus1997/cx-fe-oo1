import { Card } from "@mui/material";
import { BoxLayout } from "@root/components/layouts";

export const CommonCard = (props: any) => {
  const {
    children,
    raised = false,
    customStyles = {},
    disableScroll = false,
    onClick = undefined,
  } = props;

  return (
    <Card
      raised={raised}
      onClick={onClick}
      sx={{
        bgcolor: "common.white",
        p: 2.4,
        mt: 1.2,
        flex: 1,
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...customStyles,
      }}
    >
      <BoxLayout
        customStyles={{
          overflow: disableScroll ? "hidden" : undefined,
          overflowX: disableScroll ? undefined : "hidden",
          overflowY: disableScroll ? undefined : "auto",
          flex: disableScroll ? undefined : 1,
          minHeight: disableScroll ? undefined : 0,
        }}
      >
        {children}
      </BoxLayout>
    </Card>
  );
};

export default CommonCard;
