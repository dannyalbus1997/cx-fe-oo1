import {
  CommonCard,
  CommonDivider,
  CustomTypography,
  EditActionIcon,
  IconButton,
  ItemGridLayout,
  StackLayout,
} from "@root/components";
import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import { useUpdateCaseMutation } from "@root/services/app/cases-api/cases-api";
import { errorSnackbar, successSnackbar } from "@root/utils/snackbar";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { useState } from "react";
import { UpdateFollowupModal } from "./update-followup-modal";
import type { UpdateFollowupForm } from "./update-followup-modal";

dayjs.extend(customParseFormat);

function formatFollowupDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  const d = dayjs(dateStr);
  return d.isValid() ? d.format("DD-MMM-YYYY") : "—";
}

function toFollowupDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const d = dayjs(value);
  return d.isValid() ? d.toDate() : null;
}

export const NextFollowup = ({
  caseData,
}: {
  caseData?: CaseDetailsData | null;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updateCase, { isLoading: isUpdatingCase }] = useUpdateCaseMutation();

  const date = caseData ? formatFollowupDate(caseData.nextFollowupDate) : "—";
  const remarks = caseData?.nextFollowupRemarks ?? "—";
  const truncatedRemarks =
    remarks !== "—" && remarks.length > 120
      ? `${remarks.slice(0, 180)}…`
      : remarks;

  const data = [
    { id: 1, name: date, label: "Date" },
    { id: 2, name: truncatedRemarks, label: "Remarks" },
  ];

  return (
    <ItemGridLayout xs={12}>
      <CommonCard customStyles={{ p: 2 }}>
        <StackLayout spacing={0}>
          <StackLayout
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={0}
          >
            <CustomTypography
              variant={"h6"}
              customStyles={{
                fontWeight: 700,
                color: "grayscale.800",
              }}
            >
              Next Follow Up
            </CustomTypography>

            <IconButton
              icon={<EditActionIcon width="20px" height="20px" />}
              onClick={() => setIsModalOpen(true)}
            />
          </StackLayout>
          <CommonDivider />
          <StackLayout spacing={1}>
            {data?.map((items) => (
              <StackLayout
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                key={items?.id}
              >
                <CustomTypography
                  variant="caption"
                  customStyles={{ color: "grayscale.400" }}
                >
                  {items?.label}
                </CustomTypography>
                <CustomTypography
                  variant="text"
                  customStyles={{ fontWeight: 600 }}
                >
                  {items?.name}
                </CustomTypography>
              </StackLayout>
            ))}
          </StackLayout>
        </StackLayout>
      </CommonCard>

      <UpdateFollowupModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialDate={toFollowupDate(caseData?.nextFollowupDate)}
        initialRemarks={caseData?.nextFollowupRemarks ?? ""}
        isLoading={isUpdatingCase}
        onSubmit={async (data: UpdateFollowupForm) => {
          if (!caseData?.id) return;
          try {
            await updateCase({
              id: caseData.id,
              body: {
                nextFollowupDate: data.nextFollowupDate
                  ? dayjs(data.nextFollowupDate).toISOString()
                  : undefined,
                nextFollowupRemarks: data.remarks ?? undefined,
              },
            }).unwrap();
            successSnackbar("Next follow up updated successfully");
            setIsModalOpen(false);
          } catch (error: any) {
            const message =
              error?.data?.message ??
              (Array.isArray(error?.data?.errors) &&
                error?.data?.errors?.[0]) ??
              "Failed to update next follow up";
            errorSnackbar(message);
          }
        }}
      />
    </ItemGridLayout>
  );
};
