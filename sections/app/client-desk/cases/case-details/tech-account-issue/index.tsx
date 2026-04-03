import {
  BoxLayout,
  CommonCard,
  CommonDivider,
  CustomLoadingButton,
  CustomTypography,
  EditActionIcon,
  ItemGridLayout,
  StackLayout,
} from "@root/components";
import React, { useState } from "react";
import toast from "react-hot-toast";
import type { CaseDetailsData } from "@root/services/app/cases-api/cases-api";
import { useUpdateCaseMutation } from "@root/services/app/cases-api/cases-api";
import { UpdateStatusModal } from "./update-status-modal";
import { UpdateAssigneeModal } from "./update-assignee";
import { DescriptionModal } from "./description-modal";

function formatAssignedUser(
  assignedUser: CaseDetailsData["assignedUser"],
): string {
  if (!assignedUser) return "Unassigned";
  const name = [assignedUser.firstName, assignedUser.lastName]
    .filter(Boolean)
    .join(" ");
  return name || assignedUser.email || "Unassigned";
}

export const TechAccountIssue = ({
  caseData,
}: {
  caseData?: CaseDetailsData | null;
}) => {
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [assigneeModalOpen, setAssigneeModalOpen] = useState(false);
  const [descriptionModalOpen, setDescriptionModalOpen] = useState(false);

  const [updateCase, { isLoading: isUpdatingCase }] = useUpdateCaseMutation();

  const status = caseData?.status;
  const assignedTo = caseData ? formatAssignedUser(caseData.assignedUser) : "—";
  const currentAssigneeOption = caseData?.assignedUser
    ? {
        _id: caseData.assignedUser.id,
        label: formatAssignedUser(caseData.assignedUser),
      }
    : caseData
      ? { _id: "unassigned", label: "Unassigned" as const }
      : null;
  const fullDescription = caseData?.description ?? "";
  const DESCRIPTION_PREVIEW_LENGTH = 20;
  const descriptionPreview =
    fullDescription.length > DESCRIPTION_PREVIEW_LENGTH
      ? `${fullDescription.slice(0, DESCRIPTION_PREVIEW_LENGTH).trim()}…`
      : fullDescription;

  const data = [
    {
      id: 1,
      name: status,
      label: "Status",
      click: () => {
        setStatusModalOpen(true);
      },
    },
    {
      id: 2,
      name: assignedTo,
      label: "Assigned To",
      click: () => {
        setAssigneeModalOpen(true);
      },
    },
    {
      id: 3,
      name: descriptionPreview || "—",
      label: "Description",
      click: () => {
        setDescriptionModalOpen(true);
      },
    },
  ];
  return (
    <>
      <ItemGridLayout xs={12}>
        <CommonCard customStyles={{ p: 2 }}>
          <StackLayout spacing={0}>
            <CustomTypography
              variant={"h6"}
              customStyles={{
                fontWeight: 700,
                color: "grayscale.800",
              }}
            >
              Tech account issue
            </CustomTypography>
            <CommonDivider />
            {data?.map((items) => (
              <StackLayout
                direction="row"
                justifyContent="space-between"
                alignItems={items.id === 3 ? "flex-start" : "center"}
                spacing={0}
                key={items?.id}
              >
                <CustomTypography
                  variant="caption"
                  customStyles={{
                    color: "grayscale.400",
                    pt: items.id === 3 ? 0.5 : 0,
                  }}
                >
                  {items?.label}
                </CustomTypography>
                <StackLayout
                  direction="row"
                  alignItems="flex-start"
                  spacing={0.5}
                  customStyles={{ flex: 1, justifyContent: "flex-end" }}
                >
                  <CustomLoadingButton
                    variant="text"
                    startIcon={<EditActionIcon width="20px" height="20px" />}
                    customStyles={{
                      fontWeight: 600,
                      textAlign: "left",
                      alignItems: "flex-start",
                      minHeight: "auto",
                      py: 0,
                    }}
                    onClick={items.click}
                  >
                    {items.id === 3 ? (
                      <BoxLayout
                        customStyles={{
                          maxWidth: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical" as const,
                          wordBreak: "break-word",
                        }}
                      >
                        <CustomTypography
                          component="span"
                          variant="body2"
                          customStyles={{ fontWeight: 600 }}
                        >
                          {items?.name}
                        </CustomTypography>
                      </BoxLayout>
                    ) : (
                      items?.name
                    )}
                  </CustomLoadingButton>
                </StackLayout>
              </StackLayout>
            ))}
          </StackLayout>
        </CommonCard>
      </ItemGridLayout>
      <UpdateStatusModal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        currentStatus={status}
        currentReason={caseData?.reason ?? undefined}
        isLoading={isUpdatingCase}
        onSubmit={async (payload) => {
          if (!caseData?.id) return;
          try {
            await updateCase({
              id: caseData.id,
              body: { status: payload.status, reason: payload.reason },
            }).unwrap();
            setStatusModalOpen(false);
          } catch {}
        }}
      />
      <UpdateAssigneeModal
        open={assigneeModalOpen}
        onClose={() => setAssigneeModalOpen(false)}
        currentAssignee={currentAssigneeOption}
        isLoading={isUpdatingCase}
        onSubmit={async (payload) => {
          if (!caseData?.id) return;
          try {
            await updateCase({
              id: caseData.id,
              body: { assignedTo: payload.assignedTo },
            }).unwrap();
            toast.success("Assignee updated successfully");
            setAssigneeModalOpen(false);
          } catch (error: any) {
            const message =
              error?.data?.message ||
              (Array.isArray(error?.data?.errors) &&
                error?.data?.errors?.[0]) ||
              "Failed to update assignee";
            toast.error(message);
          }
        }}
      />
      <DescriptionModal
        open={descriptionModalOpen}
        onClose={() => setDescriptionModalOpen(false)}
        currentDescription={caseData?.description}
        isLoading={isUpdatingCase}
        onSubmit={async (payload) => {
          if (!caseData?.id) return;
          try {
            await updateCase({
              id: caseData.id,
              body: { description: payload.description },
            }).unwrap();
            setDescriptionModalOpen(false);
          } catch {}
        }}
      />
    </>
  );
};
