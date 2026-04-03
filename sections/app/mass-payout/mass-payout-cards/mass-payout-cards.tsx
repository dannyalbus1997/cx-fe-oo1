"use client";
import { useTheme } from "@mui/material";
import { BoxLayout, CustomTypography } from "@root/components";
import { motion } from "framer-motion";
import { useGetMassPayoutWidgetsQuery } from "@root/services/app/mass-payout/mass-payout-api";
import { getMassPayoutCardsData } from "./mass-payout-card-data";
import type { MassPayoutCardProps } from "./mass-payout-cards.interface";
import { cardsStyles } from "./mass-payout-cards.styles";

const MassCard: React.FC<MassPayoutCardProps> = ({
  icon,
  title,
  value,
  subtitle,
  trendText,
  trendColor,
  valueColor,
  iconBackgroundColor,
}) => {
  return (
    <BoxLayout
      component={motion.div}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      customStyles={cardsStyles?.cardContainer}
    >
      <BoxLayout
        customStyles={cardsStyles?.iconContainer?.(iconBackgroundColor)}
      >
        <BoxLayout customStyles={cardsStyles?.iconInnerContainer}>
          {icon}
        </BoxLayout>
      </BoxLayout>

      <BoxLayout customStyles={cardsStyles?.contentContainer}>
        <CustomTypography
          variant="textMd"
          fontWeight={600}
          color="grayscale.800"
        >
          {title}
        </CustomTypography>
        {subtitle && (
          <CustomTypography variant="textSm" color="grayscale.500">
            {subtitle}
          </CustomTypography>
        )}
        {trendText && (
          <CustomTypography
            color={trendColor || "success.600"}
            variant="textMd"
            customStyles={cardsStyles?.trendTextTypography?.(trendColor)}
          >
            {trendText}
          </CustomTypography>
        )}
      </BoxLayout>

      <BoxLayout customStyles={cardsStyles?.valueContainer}>
        <CustomTypography
          variant="xsBold"
          customStyles={cardsStyles?.valueText?.(valueColor)}
        >
          {value}
        </CustomTypography>
      </BoxLayout>
    </BoxLayout>
  );
};

const MassPayoutCard: React.FC = () => {
  const theme = useTheme();
  const { data: widgetsResponse, isSuccess } = useGetMassPayoutWidgetsQuery();
  const widgets = isSuccess ? (widgetsResponse?.data ?? null) : undefined;
  const cardsData = getMassPayoutCardsData(theme, widgets);

  return (
    <BoxLayout customStyles={cardsStyles?.gridContainer}>
      {cardsData?.map((card, index) => (
        <BoxLayout
          key={index}
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * 0.1,
            ease: "easeOut",
          }}
        >
          <MassCard {...card} />
        </BoxLayout>
      ))}
    </BoxLayout>
  );
};

export default MassPayoutCard;
