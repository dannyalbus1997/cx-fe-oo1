"use client";
import Image from "next/image";
import { EUR, GBP } from "@root/images";
import CheckIcon from "@mui/icons-material/Check";
import { getCurrencySymbol } from "./fiat-cards.data";
import { fiatCardsStyles } from "./fiat-cards.styles";
import type { FiatCardsProps, AccountCard } from "./fiat-cards.interface";
import { BoxLayout, CustomTypography, ContainerGridLayout, ItemGridLayout, PlusIcon, CustomSkeleton } from "@root/components";

const FiatCards = ({ isLoading, accountsData, selectedCardId, onCardClick, onRequestAccountClick }: FiatCardsProps) => {
  return (
    <ContainerGridLayout spacing={2} customStyles={fiatCardsStyles?.container}>
      {isLoading
        ? Array.from({ length: 2 }).map((_, index: number) => (
          <ItemGridLayout key={`skeleton-${index}`} xs={12} sm={12} md={6} lg={3}>
            <BoxLayout customStyles={fiatCardsStyles?.card?.(false)}>
              <BoxLayout customStyles={fiatCardsStyles?.header}>
                <CustomSkeleton variant="circular" width={32} height={32} />
              </BoxLayout>
              <BoxLayout customStyles={fiatCardsStyles?.content}>
                <BoxLayout customStyles={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <CustomSkeleton width="40%" height={20} customStyles={{ mb: 0.5 }} />
                  <CustomSkeleton width="60%" height={16} />
                </BoxLayout>
                <CustomSkeleton width="50%" height={18} />
              </BoxLayout>
            </BoxLayout>
          </ItemGridLayout>
        ))
        : accountsData?.map((card: AccountCard, index: number) => {
          const cardId = card?.id;
          const isSelected = selectedCardId === cardId;
          const flag = card?.currencyCode === "EUR" ? EUR : GBP;
          const currencySymbol = getCurrencySymbol(card?.currencyCode);
          return (
            <ItemGridLayout key={cardId || index} xs={12} sm={12} md={6} lg={3}>
              <BoxLayout
                onClick={() => onCardClick?.(cardId)}
                customStyles={fiatCardsStyles?.card?.(isSelected)}
              >
                <BoxLayout customStyles={fiatCardsStyles?.header}>
                  <BoxLayout customStyles={fiatCardsStyles?.flagIcon}>
                    <Image
                      src={flag?.src}
                      alt={`${card?.currencyCode} Flag`}
                      width={32}
                      height={32}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  </BoxLayout>

                  {isSelected && (
                    <BoxLayout sx={fiatCardsStyles?.checkMarkBox}>
                      <CheckIcon sx={fiatCardsStyles?.checkMarkIcon} />
                    </BoxLayout>
                  )}
                </BoxLayout>

                <BoxLayout customStyles={fiatCardsStyles?.content}>
                  <BoxLayout
                    customStyles={{
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <CustomTypography
                      variant="textMdBold"
                      customStyles={fiatCardsStyles?.currencyText}
                    >
                      {card?.currencyCode}
                    </CustomTypography>
                    <CustomTypography
                      variant="textSm"
                      customStyles={fiatCardsStyles?.accountIdText}
                    >
                      {card?.internalAccountId}
                    </CustomTypography>
                  </BoxLayout>
                  <CustomTypography
                    variant="xsBold"
                    customStyles={fiatCardsStyles?.amountText}
                  >
                    {currencySymbol} {card?.availableBalance}
                  </CustomTypography>
                </BoxLayout>
              </BoxLayout>
            </ItemGridLayout>
          );
        })}

      <ItemGridLayout xs={12} sm={12} md={6} lg={3}>
        <BoxLayout
          onClick={onRequestAccountClick}
          customStyles={fiatCardsStyles?.requestCard}
        >
          <BoxLayout>
            <PlusIcon height="32px" width="32px" iconColor="grayscale.500" />
          </BoxLayout>
          <CustomTypography
            variant="textSmMedium"
            customStyles={fiatCardsStyles?.requestCardText}
          >
            Request Account
          </CustomTypography>
        </BoxLayout>
      </ItemGridLayout>
    </ContainerGridLayout>
  );
};

export default FiatCards;
