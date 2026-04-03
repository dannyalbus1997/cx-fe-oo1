"use client";

import {
  BoxLayout,
  ChipStatus,
  CommonCard,
  StackLayout,
  CustomTooltip,
  CommonDivider,
  CustomSkeleton,
  ItemGridLayout,
  DropdownButton,
  CustomTypography,
  ContainerGridLayout,
} from "@root/components";
import Image from "next/image";
import { motion } from "framer-motion";
import { CountryFlag } from "@root/images";
import { useCompanyInfo } from "./use-company-info";
import { companyInfoCardStyles } from "./company-info.style";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { CompanyInfoCardProps } from "./company-info.interface";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const CompanyInfoCard: React.FC<CompanyInfoCardProps> = ({ companyInfo, isLoading }) => {
  const {
    formatDate,
    getStatusChipType,
    getRiskTypeChipType,
    statusDropdownOptions,
    isUpdatingStatus,
  } = useCompanyInfo(companyInfo?.id);

  const status = companyInfo?.status ?? "N/A";
  const companyAccountStatus =
    companyInfo?.companyAccountStatus ?? companyInfo?.status ?? "N/A";
  const riskType = companyInfo?.riskType || "N/A";

  if (isLoading) {
    return (
      <BoxLayout
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          ease: "easeOut"
        }}
      >
        <CommonCard customStyles={companyInfoCardStyles.cardStyles}>
          <StackLayout spacing={2}>
            <ContainerGridLayout spacing={1}>
              <ItemGridLayout xs={12} sm={6} md={6} lg={6} xl={8}>
                <CustomSkeleton width="60%" height={24} />
              </ItemGridLayout>
              <ItemGridLayout
                xs={12}
                sm={6}
                md={6}
                lg={6}
                xl={4}
                customStyles={companyInfoCardStyles.lastLoginIPGrid}
              >
                <CustomSkeleton width="70%" height={20} />
              </ItemGridLayout>
            </ContainerGridLayout>

            <ContainerGridLayout spacing={1}>
              <ItemGridLayout xs={12}>
                <BoxLayout customStyles={companyInfoCardStyles.countryFlagContainer}>
                  <BoxLayout customStyles={companyInfoCardStyles.countryFlagBox}>
                    <CustomSkeleton variant="circular" width={32} height={32} />
                    <CustomSkeleton width={80} height={20} />
                  </BoxLayout>

                  <BoxLayout customStyles={companyInfoCardStyles.verificationChipsContainer}>
                    <CustomSkeleton width={100} height={24} variant="rounded" />
                    <CustomSkeleton width={100} height={24} variant="rounded" />
                  </BoxLayout>
                </BoxLayout>
              </ItemGridLayout>
            </ContainerGridLayout>
            <CommonDivider customStyles={companyInfoCardStyles.dividerStyles} />

            <ContainerGridLayout spacing={1}>
              <ItemGridLayout xs={12} md={4}>
                <CustomSkeleton width="100%" height={36} variant="rounded" />
              </ItemGridLayout>
              <ItemGridLayout xs={12} md={8}>
                <StackLayout
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  customStyles={companyInfoCardStyles.statusChipsStack}
                >
                  <BoxLayout customStyles={companyInfoCardStyles.chipWithIconContainer}>
                    <CustomSkeleton width={16} height={16} variant="circular" />
                    <CustomSkeleton width={80} height={24} variant="rounded" />
                  </BoxLayout>
                  <BoxLayout customStyles={companyInfoCardStyles.chipWithIconContainer}>
                    <CustomSkeleton width={16} height={16} variant="circular" />
                    <CustomSkeleton width={80} height={24} variant="rounded" />
                  </BoxLayout>
                  <CustomSkeleton width={120} height={20} />
                </StackLayout>
              </ItemGridLayout>
            </ContainerGridLayout>
          </StackLayout>
        </CommonCard>
      </BoxLayout>
    );
  }

  return (
    <BoxLayout
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
      whileHover={{
        scale: 1.01,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
    >
      <CommonCard customStyles={companyInfoCardStyles.cardStyles}>
        <StackLayout spacing={2}>
          <ContainerGridLayout spacing={1}>
            <ItemGridLayout xs={12} sm={6} md={6} lg={6} xl={8}>
              <CustomTypography variant="xsBold" color="text.primary">
                {companyInfo?.tradingName || "N/A"}
              </CustomTypography>
            </ItemGridLayout>
            <ItemGridLayout
              xs={12}
              sm={6}
              md={6}
              lg={6}
              xl={4}
              customStyles={companyInfoCardStyles.lastLoginIPGrid}
            >
              <CustomTypography variant="textSmBold" color="grayscale.500">
                Last Login IP: {companyInfo?.activityLog?.ipAddress || "N/A"}
              </CustomTypography>
            </ItemGridLayout>
          </ContainerGridLayout>

          <ContainerGridLayout spacing={1}>
            <ItemGridLayout xs={12}>
              <BoxLayout customStyles={companyInfoCardStyles.countryFlagContainer}>
                <BoxLayout customStyles={companyInfoCardStyles.countryFlagBox}>
                  <Image
                    src={CountryFlag.src}
                    alt="Country Flag"
                    width={32}
                    height={32}
                  />
                  <CustomTypography variant="textSmMedium" color="secondary.500">
                    {companyInfo?.country || "N/A"}
                  </CustomTypography>
                </BoxLayout>

                <BoxLayout customStyles={companyInfoCardStyles.verificationChipsContainer}>
                  <ChipStatus
                    label={companyInfo?.email ? "Email Verified" : "Email Unverified"}
                    type={companyInfo?.email ? "success" : "error"}
                    size="small"
                  />
                  <ChipStatus
                    label={companyInfo?.phone ? "Phone Verified" : "Phone Unverified"}
                    type={companyInfo?.phone ? "success" : "error"}
                    size="small"
                  />
                </BoxLayout>
              </BoxLayout>
            </ItemGridLayout>
          </ContainerGridLayout>
          <CommonDivider customStyles={companyInfoCardStyles.dividerStyles} />

          <ContainerGridLayout spacing={1}>
            <ItemGridLayout xs={12} md={4}>
              <DropdownButton
                dropdownOptions={statusDropdownOptions}
                btnVariant="contained"
                color="primary"
                endIcon={<KeyboardArrowDownIcon />}
                dropdownName={companyAccountStatus}
                sx={companyInfoCardStyles.dropdownButtonStyles}
                size="small"
                disabled={isUpdatingStatus || !companyInfo?.id}
              />
            </ItemGridLayout>
            <ItemGridLayout xs={12} md={8}>
              <StackLayout
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                alignItems={{ xs: "flex-start", sm: "center" }}
                customStyles={companyInfoCardStyles.statusChipsStack}
              >
                <BoxLayout customStyles={companyInfoCardStyles.chipWithIconContainer}>
                  <CustomTooltip
                    title="Risk type status assigned to this application by Sumsub."
                    placement="top"
                    slotProps={{
                      tooltip: {
                        sx: {
                          fontSize: "10px",
                          fontWeight: "textXs",
                        },
                      },
                    }}
                  >
                    <InfoOutlinedIcon sx={companyInfoCardStyles.infoIcon} />
                  </CustomTooltip>
                  <ChipStatus
                    label={riskType}
                    type={getRiskTypeChipType(riskType)}
                    size="small"
                  />
                </BoxLayout>
                <BoxLayout customStyles={companyInfoCardStyles.chipWithIconContainer}>
                  <CustomTooltip
                    title="Compliance status is set by Sumsub or by the system admin or partner bank."
                    placement="top"
                    slotProps={{
                      tooltip: {
                        sx: {
                          height: "35px",
                          fontSize: "10px",
                          fontWeight: "textXs",
                        },
                      },
                    }}
                  >
                    <InfoOutlinedIcon sx={companyInfoCardStyles.infoIcon} />
                  </CustomTooltip>
                  <ChipStatus
                    label={status}
                    type={getStatusChipType(status)}
                    size="small"
                  />
                </BoxLayout>

                <CustomTypography variant="textSm" color="grayscale.500">
                  {formatDate(companyInfo?.approvedAt)}
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>
          </ContainerGridLayout>
        </StackLayout>
      </CommonCard>
    </BoxLayout>
  );
};

export default CompanyInfoCard;
