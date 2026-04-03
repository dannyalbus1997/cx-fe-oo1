"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BoxLayout,
  CommonCard,
  CustomPagination,
  CustomTypography,
  StackLayout,
} from "@root/components";
import type { CaseHistoryEntry } from "@root/services/app/cases-api/cases-api";
import { useGetCaseHistoryQuery } from "@root/services/app/cases-api/cases-api";
import dayjs from "dayjs";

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
  id: string;
  title: string;
  by: string;
  reason: string;
  email: string;
  dated: string;
}

function formatHistoryDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

function mapHistoryEntryToItem(entry: CaseHistoryEntry): CaseHistoryItem {
  return {
    id: entry.id,
    title: entry.activity ?? "—",
    by: entry.createdByName ?? "—",
    reason: entry.reason ?? "—",
    email: entry.email ?? "—",
    dated: formatHistoryDate(entry.createdAt),
  };
}

const HISTORY_PAGE_SIZE = 3;

export const CaseHistory = ({ caseId }: { caseId?: string | null }) => {
  const [page, setPage] = useState(1);
  const offset = (page - 1) * HISTORY_PAGE_SIZE;

  useEffect(() => {
    setPage(1);
  }, [caseId]);

  const { data, isLoading, isError } = useGetCaseHistoryQuery(
    {
      id: caseId ?? "",
      params: { limit: HISTORY_PAGE_SIZE, offset },
    },
    { skip: !caseId },
  );

  const historyItems = useMemo(
    () => (data?.history ?? []).map(mapHistoryEntryToItem),
    [data?.history],
  );

  const meta = data?.meta;
  const totalPages = Math.max(1, meta?.pages ?? 1);
  const currentPage = meta?.page ?? page;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  if (!caseId) return null;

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
        width: "100%",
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

      {isLoading && (
        <CustomTypography
          variant="body2"
          customStyles={{ color: "grayscale.600" }}
        >
          Loading history...
        </CustomTypography>
      )}

      {isError && (
        <CustomTypography
          variant="body2"
          customStyles={{ color: "error.main" }}
        >
          Failed to load history.
        </CustomTypography>
      )}

      {!isLoading && !isError && historyItems.length === 0 && (
        <CustomTypography
          variant="body2"
          customStyles={{ color: "grayscale.600" }}
        >
          No history entries yet.
        </CustomTypography>
      )}

      {!isLoading && !isError && historyItems.length > 0 && (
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

              <BoxLayout customStyles={{ flex: 1, minWidth: 0 }}>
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
                  <CustomTypography variant="body2" fontWeight={600}>
                    {dayjs(item.dated).format("MM-DD-YYYY")}
                    <CustomTypography component="p" variant="caption">
                      {dayjs(item.dated).format("h:mm A")}
                    </CustomTypography>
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
      )}

      {!isLoading && !isError && historyItems.length > 0 && totalPages > 1 && (
        <BoxLayout
          customStyles={{ mt: 2, display: "flex", justifyContent: "center" }}
        >
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </BoxLayout>
      )}
    </CommonCard>
  );
};
