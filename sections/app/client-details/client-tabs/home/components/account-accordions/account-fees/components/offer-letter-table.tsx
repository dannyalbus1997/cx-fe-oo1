"use client";

import React, { useMemo } from "react";
import dayjs from "dayjs";
import { Box } from "@mui/material";
import { CustomTable, CustomTypography, IconButton } from "@root/components";
import { ViewActionIcon, EditActionIcon, DeleteIcon } from "@root/components";

type OfferLetterStatus = "Draft" | "Unsigned" | "Signed";

interface OfferLetter {
  id: string;
  created: string;
  status: OfferLetterStatus;
  signed: string | null;
}

interface AccountFeeRecommendation {
  id?: string;
  created?: string;
  createdAt?: string;
  status?: OfferLetterStatus | string;
  signed?: string | null;
  signedAt?: string | null;
  [key: string]: any;
}

interface OfferLetterTableProps {
  data?: OfferLetter[];
  accountFeeRecommendations?: AccountFeeRecommendation[] | null;
  totalPages?: number;
  currentPage?: number;
  onPageChange?: (event: unknown, page: number) => void;
  paginationLimit?: number;
  isFetching?: boolean;
  setPage?: (updater: React.SetStateAction<{ limit: number; offset: number }>) => void;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const OfferLetterTable: React.FC<OfferLetterTableProps> = ({
  data,
  accountFeeRecommendations,
  totalPages = 0,
  currentPage = 1,
  onPageChange,
  paginationLimit = 10,
  isFetching = false,
  setPage,
  onView,
  onEdit,
  onDelete,
}) => {
  const mappedData = useMemo(() => {
    if (accountFeeRecommendations && accountFeeRecommendations.length > 0) {
      return accountFeeRecommendations.map((item: AccountFeeRecommendation): OfferLetter => {
        const id = item.id || "N/A";
        const created = item.createdAt || "N/A";
        const signed = item.signed || item.signedAt || null;

        let status: OfferLetterStatus = "Unsigned";
        if (item.status) {
          const s = String(item.status);
          status = s === "Signed" ? "Signed" : s === "Draft" ? "Draft" : "Unsigned";
        } else if (signed) {
          status = "Signed";
        }

        return {
          id,
          created,
          status,
          signed,
        };
      });
    }
    return data || [];
  }, [accountFeeRecommendations, data]);

  const columns = [
    {
      id: "created",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Created
        </CustomTypography>
      ),
      accessorFn: (row: OfferLetter) => row.created,
      cell: (info: any) => (
        <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
          {dayjs(info.getValue()).format("DD-MMM-YYYY hh:mm A")}
        </CustomTypography>
      ),
      isSortable: false,
    },
    {
      id: "status",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Status
        </CustomTypography>
      ),
      accessorFn: (row: OfferLetter) => row.status,
      cell: (info: any) => {
        const status = info.getValue() as OfferLetterStatus;
        const color =
          status === "Signed"
            ? "success.main"
            : status === "Draft"
              ? "grayscale.600"
              : "warning.main";
        return (
          <CustomTypography
            variant="textXs"
            customStyles={{ color }}
          >
            {status}
          </CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "signed",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Signed
        </CustomTypography>
      ),
      accessorFn: (row: OfferLetter) => row.signed,
      cell: (info: any) => {
        const signed = info.getValue();
        return (
          <CustomTypography variant="textXs" customStyles={{ color: "grayscale.900" }}>
            {signed ? dayjs(signed).format("DD-MMM-YYYY hh:mm A") : "Not signed"}
          </CustomTypography>
        );
      },
      isSortable: false,
    },
    {
      id: "actions",
      header: (
        <CustomTypography
          variant="textSm"
          customStyles={{ color: "grayscale.900", fontWeight: 600 }}
        >
          Actions
        </CustomTypography>
      ),
      accessorFn: (row: OfferLetter) => row.id,
      cell: (info: any) => {
        const row = info.row.original as OfferLetter;
        return (
          <Box display="flex" alignItems="center" gap={0.5}>
            {row.status === "Signed" && (
              <IconButton
                icon={<ViewActionIcon width="18px" height="18px" />}
                onClick={() => onView?.(row.id)}
                size="small"
              />
            )}

            {(row.status === "Draft" || row.status === "Unsigned") && (
              <>
                <IconButton
                  icon={<EditActionIcon width="18px" height="18px" />}
                  onClick={() => onEdit?.(row.id)}
                  size="small"
                />
                <IconButton
                  icon={<DeleteIcon width="18px" height="18px" iconColor="grayscale.500" />}
                  onClick={() => onDelete?.(row.id)}
                  size="small"
                />
              </>
            )}
          </Box>
        );
      },
      isSortable: false,
    },
  ];

  return (
    <Box sx={{ mt: 3 }}>
      <CustomTable
        columns={columns}
        data={mappedData}
        isPagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={onPageChange}
        paginationLimit={paginationLimit}
        setPage={setPage}
        paginationPageKeyName="offset"
        isFetching={isFetching}
        isLoading={false}
        isError={false}
        isSuccess={true}
      />
    </Box>
  );
};

export default OfferLetterTable;

