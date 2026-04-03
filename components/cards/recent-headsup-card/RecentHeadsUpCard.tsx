"use client";
import React from "react";
import { Avatar } from "@mui/material";
import Image from "next/image";
import { CardImg } from "../../../images";
import { ChipStatus } from "../../chips";
import { CardContent, CommonCard } from "../custom-card";
import { BoxLayout } from "../../layouts";
import { CustomTypography } from "../../custom-typography";
import { RecentHeadsUpCardI } from "./RecentHeadsUpCard.interface";
import { recentHeadsUpCardStyles } from "./RecentHeadsupCard.styles";

const RecentHeadsUpsCard: React.FC<RecentHeadsUpCardI> = ({
  title,
  status,
  name,
  avatarImg,
  altText,
  sx,
}: RecentHeadsUpCardI) => {
  return (
    <CommonCard customStyles={recentHeadsUpCardStyles.card(sx)}>
      <Image
        src={CardImg}
        alt={"Compliance Sheet"}
        height={170}
        width={300}
        objectFit="cover"
      />

      <BoxLayout customStyles={recentHeadsUpCardStyles.container}>
        <BoxLayout customStyles={recentHeadsUpCardStyles.headerRow}>
          <BoxLayout>
            {title && (
              <CustomTypography
                variant="body2"
                sx={recentHeadsUpCardStyles.titleText}
              >
                {title}
              </CustomTypography>
            )}
          </BoxLayout>
        </BoxLayout>

        <BoxLayout customStyles={recentHeadsUpCardStyles.bottomRow}>
          <BoxLayout customStyles={recentHeadsUpCardStyles.avatarRow}>
            {avatarImg && typeof avatarImg === "string" && (
              <BoxLayout>
                <Avatar
                  alt={altText}
                  src={avatarImg}
                  sx={recentHeadsUpCardStyles.avatar}
                />
              </BoxLayout>
            )}
            <CardContent customStyles={recentHeadsUpCardStyles.cardContent}>
              {name && (
                <CustomTypography
                  variant="body2"
                  color="grey.400"
                  sx={recentHeadsUpCardStyles.nameText}
                >
                  {name}
                </CustomTypography>
              )}
            </CardContent>
          </BoxLayout>

          <BoxLayout>
            <ChipStatus type="default" label={status} size="small" />
          </BoxLayout>
        </BoxLayout>
      </BoxLayout>
    </CommonCard>
  );
};

export default RecentHeadsUpsCard;
