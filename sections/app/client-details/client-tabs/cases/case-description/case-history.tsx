"use client";

import React from "react";
import { BoxLayout, CommonCard, CustomTypography, StackLayout } from "@root/components";

const HistoryRow = ({ label, value }: { label: string; value: string }) => (
  <BoxLayout customStyles={{ display: "flex", gap: 1, alignItems: "baseline" }}>
    <CustomTypography
      variant="textSm"
      customStyles={{
        color: "grayscale.600",
        fontWeight: 600,
        minWidth: 56,
      }}
    >
      {label}:
    </CustomTypography>
    <CustomTypography
      variant="textSm"
      customStyles={{
        color: "grayscale.800",
        lineHeight: 1.5,
      }}
    >
      {value}
    </CustomTypography>
  </BoxLayout>
);

export interface CaseHistoryItem {
  id: number;
  title: string;
  by: string;
  reason: string;
  email: string;
  dated: string;
  comments?: string[];
}

const CASE_HISTORY_DATA: CaseHistoryItem[] = [
  {
    id: 1,
    title: "Created",
    by: "System",
    reason: "Case created for transaction verification",
    email: "system@cosmonyx.co.uk",
    dated: "22-Dec-2025 4:38 PM",
  },
  {
    id: 2,
    title: "Status Updated",
    by: "Farihka Almas",
    reason: "Status changed to Open for review",
    email: "farihka.almas@consultancyoutfit.co.uk",
    dated: "02-Feb-2026 10:33 AM",
  },
  {
    id: 3,
    title: "Note Added",
    by: "Farihka Almas",
    reason: "Need to verify the transaction with client",
    email: "farihka.almas@consultancyoutfit.co.uk",
    dated: "02-Feb-2026 10:35 AM",
  },
  {
    id: 4,
    title: "Assignee Changed",
    by: "John Doe",
    reason: "Reassigned to compliance team",
    email: "john.doe@cosmonyx.co.uk",
    dated: "03-Feb-2026 9:15 AM",
  },
];

export const CaseHistory = () => {
  const historyItems = CASE_HISTORY_DATA;

  return (
    <CommonCard
      disableScroll
      customStyles={{
        boxShadow: "none !important",
        border: "1px solid",
        borderColor: "grayscale.200",
        borderRadius: "12px",
        pt: { xs: 2, sm: 1.5 },
        px: { xs: 2, sm: 1.5 },
        pb: { xs: 2, sm: 5.5 },
        bgcolor: "common.white",
        mt: 2,
        // maxHeight: 600,
        width: "100%"
      }}
    >
      <CustomTypography
        variant="textLgMedium"
        customStyles={{ color: "grayscale.800", mb: 2 }}
      >
        History
      </CustomTypography>

      <BoxLayout
        customStyles={{
          width: "100%",
          height: "1px",
          bgcolor: "grayscale.200",
          mb: 2,
        }}
      />

      <BoxLayout
        customStyles={{
          position: "relative",
          pl: 0,
          maxHeight: 720,
          overflowY: "auto",
          scrollbarWidth: "none",
        }}
      >
        <BoxLayout
          customStyles={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 10,
            width: "1px",
            bgcolor: "grayscale.200",
            zIndex: 0,
          }}
        />

        {historyItems.map((item, index) => (
          <BoxLayout
            customStyles={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1,
              position: "relative",
              mb: index !== historyItems.length - 1 ? 3 : 0,
            }}
            key={item.id}
          >
            <BoxLayout
              customStyles={{
                position: "relative",
                width: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flexShrink: 0,
                pt: 0.5,
                zIndex: 1,
              }}
            >
              <BoxLayout
                customStyles={{
                  position: "relative",
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  bgcolor: "grayscale.100",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BoxLayout
                  customStyles={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    bgcolor: "common.black",
                  }}
                />
              </BoxLayout>
            </BoxLayout>

            <BoxLayout
              customStyles={{ flex: 1, minWidth: 0 }}>
              <BoxLayout
                customStyles={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1.5,
                  gap: 2,
                }}
              >
                <CustomTypography
                  variant="textMdMedium"
                  customStyles={{
                    color: "grayscale.900",
                    fontWeight: 600,
                  }}
                >
                  {item.title}
                </CustomTypography>
                <CustomTypography
                  variant="textSm"
                  customStyles={{
                    color: "grayscale.600",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.dated}
                </CustomTypography>
              </BoxLayout>

              <StackLayout spacing={0.75} customStyles={{ mb: 2 }}>
                <HistoryRow label="By" value={item.by} />
                <HistoryRow label="Reason" value={item.reason} />
                <HistoryRow label="Email" value={item.email} />
                <HistoryRow label="Dated" value={item.dated} />
              </StackLayout>

              {index !== historyItems.length - 1 && (
                <BoxLayout
                  customStyles={{
                    width: "100%",
                    height: "1px",
                    bgcolor: "grayscale.200",
                  }}
                />
              )}
            </BoxLayout>
          </BoxLayout>
        ))}
      </BoxLayout>
    </CommonCard>
  );
};
