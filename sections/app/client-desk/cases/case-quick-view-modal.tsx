"use client";

import {
  ApiErrorState,
  BoxLayout,
  ChipStatus,
  CommonCircularProgress,
  ContainerGridLayout,
  CustomModal,
  CustomTypography,
  ItemGridLayout,
  StackLayout,
} from "@root/components";
import dayjs from "dayjs";
import { useGetCaseByIdQuery } from "@root/services/app/cases-api/cases-api";

interface CaseQuickViewModalProps {
  open: boolean;
  caseId: string | null;
  onClose: () => void;
}

export const CaseQuickViewModal = ({
  open,
  caseId,
  onClose,
}: CaseQuickViewModalProps) => {
  const {
    data: caseData,
    isLoading,
    isError,
  } = useGetCaseByIdQuery(caseId ?? "", {
    skip: !caseId,
  });

  const getStatusConfig = () => {
    const status = caseData?.status;
    if (status === "Open") return { type: "info" as const, label: "Open" };
    if (status === "In Progress")
      return { type: "warning" as const, label: "In Progress" };
    if (status === "Blocked")
      return { type: "error" as const, label: "Blocked" };
    return { type: "success" as const, label: "Closed" };
  };

  const statusConfig = getStatusConfig();

  const renderContent = () => {
    if (!caseId) {
      return (
        <CustomTypography variant="body2" customStyles={{ p: 2 }}>
          No case selected.
        </CustomTypography>
      );
    }

    if (isLoading) {
      return (
        <BoxLayout
          customStyles={{
            minHeight: 160,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CommonCircularProgress size={40} progressBarColor="secondary.main" />
        </BoxLayout>
      );
    }

    if (isError || !caseData) {
      return (
        <ApiErrorState
          height="auto"
          messageVisibility
          message="Failed to load case details. Please try again."
          buttonVisibility={false}
          sx={{
            py: 4,
          }}
        />
      );
    }

    const followupDate = caseData.nextFollowupDate
      ? dayjs(caseData.nextFollowupDate).format("DD-MMM-YYYY h:mm A")
      : null;

    return (
      <BoxLayout
        customStyles={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <BoxLayout
          customStyles={{
            bgcolor: "grayscale.50",
            borderRadius: 2,
            p: { xs: 2, sm: 2.5 },
          }}
        >
          <StackLayout
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={1.5}
          >
            <StackLayout spacing={0.5}>
              <CustomTypography
                variant="caption"
                customStyles={{ color: "grayscale.600" }}
              >
                Case ID
              </CustomTypography>
              <CustomTypography
                variant="textLgBold"
                customStyles={{ color: "grayscale.900" }}
              >
                {caseData.caseId ?? caseData.id}
              </CustomTypography>
            </StackLayout>

            <ChipStatus
              label={statusConfig.label}
              type={statusConfig.type}
              size="medium"
              shape="fullRounded"
              sx={{ minWidth: 110, justifyContent: "center" }}
            />
          </StackLayout>

          <ContainerGridLayout spacing={2} customStyles={{ mt: 2 }}>
            <ItemGridLayout xs={12} sm={6}>
              <StackLayout spacing={0.5}>
                <CustomTypography
                  variant="caption"
                  customStyles={{ color: "grayscale.600" }}
                >
                  Title
                </CustomTypography>
                <CustomTypography variant="textSmBold">
                  {caseData.title || "—"}
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>

            <ItemGridLayout xs={12} sm={6}>
              <StackLayout spacing={0.5}>
                <CustomTypography
                  variant="caption"
                  customStyles={{ color: "grayscale.600" }}
                >
                  Type
                </CustomTypography>
                <CustomTypography variant="textSmBold">
                  {caseData.caseType || "—"}
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>

            <ItemGridLayout xs={12}>
              <StackLayout spacing={0.5}>
                <CustomTypography
                  variant="caption"
                  customStyles={{ color: "grayscale.600" }}
                >
                  Description
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  customStyles={{ color: "grayscale.800" }}
                >
                  {caseData.description || "—"}
                </CustomTypography>
              </StackLayout>
            </ItemGridLayout>
          </ContainerGridLayout>
        </BoxLayout>

        <BoxLayout
          customStyles={{
            borderRadius: 2,
            border: "1px solid",
            borderColor: "grayscale.200",
            p: { xs: 2, sm: 2.5 },
          }}
        >
          <StackLayout spacing={1.5}>
            <CustomTypography
              variant="textSmBold"
              customStyles={{ color: "grayscale.900" }}
            >
              Remarks
            </CustomTypography>

            {caseData.nextFollowupRemarks ? (
              <StackLayout
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                spacing={1}
              >
                <StackLayout
                  direction="row"
                  spacing={1.5}
                  alignItems="flex-start"
                >
                  <BoxLayout
                    customStyles={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "grayscale.900",
                      mt: 0.75,
                      flexShrink: 0,
                    }}
                  />
                  <CustomTypography
                    variant="textSm"
                    customStyles={{ color: "grayscale.800" }}
                  >
                    {caseData.nextFollowupRemarks}
                  </CustomTypography>
                </StackLayout>

                {followupDate && (
                  <CustomTypography
                    variant="caption"
                    customStyles={{
                      color: "grayscale.600",
                      whiteSpace: { xs: "normal", sm: "nowrap" },
                    }}
                  >
                    {followupDate}
                  </CustomTypography>
                )}
              </StackLayout>
            ) : (
              <CustomTypography variant="textSm" color="grayscale.600">
                No remarks available.
              </CustomTypography>
            )}
          </StackLayout>
        </BoxLayout>
      </BoxLayout>
    );
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="Case"
      rejectText="Close"
      hideAcceptBtn
      maxWidth="sm"
    >
      {renderContent()}
    </CustomModal>
  );
};
