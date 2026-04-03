"use client";
import React from "react";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { iconCardStyles } from "./IconCard.styles";
import { BoxLayout } from "../../layouts";
import { IconCardI } from "./IconCard.interface";
import { CardContent, CommonCard } from "../custom-card";
import { CustomTypography } from "../../custom-typography";

const IconCard: React.FC<IconCardI> = ({
  content,
  avatarSrc,
  favorite = false,
}: IconCardI) => {
  if (!content) return null;

  return (
    <CommonCard customStyles={iconCardStyles.card}>
      <BoxLayout customStyles={iconCardStyles.cardHeaderBox}>
        {favorite ? (
          <BookmarkIcon sx={iconCardStyles.bookmarkIcon} />
        ) : (
          <BoxLayout sx={iconCardStyles.emptyBookmarkBox} />
        )}

        {content && avatarSrc && (
          <BoxLayout customStyles={iconCardStyles.avatarBox}>
            {avatarSrc}
          </BoxLayout>
        )}
      </BoxLayout>

      <BoxLayout>
        <CardContent customStyles={iconCardStyles.cardContent}>
          {content && (
            <CustomTypography
              variant="body2"
              customStyles={iconCardStyles.contentText}
            >
              {content}
            </CustomTypography>
          )}
        </CardContent>
      </BoxLayout>
    </CommonCard>
  );
};

export default IconCard;
