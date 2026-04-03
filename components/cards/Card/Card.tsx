import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  SxProps,
  useTheme,
} from "@mui/material";

interface Props {
  title?: string;
  content?: string;
  avatarSrc?: string | React.ReactNode;
  sx?: SxProps;
}

const MyCard: React.FC<Props> = ({ title, content, avatarSrc, sx }: Props) => {
  const theme = useTheme();
  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        width: "25%",
        minWidth: "348px",
        padding: "16px",
        gap: "5px",
        borderRadius: "8px",
        border: `1px solid ${theme.palette.grey[900]}`,
        backgroundColor: theme.palette.common.white,
        boxShadow: "none",
        ...sx,
      }}
    >
      {avatarSrc &&
        (typeof avatarSrc === "string" ? (
          <Avatar src={avatarSrc} alt={`${title} avatar`} />
        ) : (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {avatarSrc}
          </Box>
        ))}
      <CardContent
        sx={{
          "&:last-child": {
            paddingBottom: 0,
            padding: "0px 5px",
          },
        }}
      >
        <Typography
          variant="h6"
          component="div"
          color={theme.palette.grey[400]}
          sx={{
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>
        {content && (
          <Typography
            variant="body2"
            color={theme.palette.grey[400]}
            sx={{ whiteSpace: "pre-line", fontSize: "14px", fontWeight: 600 }}
          >
            {content}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default MyCard;
