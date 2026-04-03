"use client";

import {
  ChipStatus,
  ContainerGridLayout,
  CustomTypography,
  ItemGridLayout,
  StackLayout,
} from "@root/components";
import { useGetCaseByIdQuery } from "@root/services/app/cases-api/cases-api";
import { useSearchParams } from "next/navigation";
import { TechAccountIssue } from "./tech-account-issue";
import { AttachedTransactions } from "./attached-transactions";
import { CaseHistory } from "./case-history/case-history";
import { NextFollowup } from "./next-followup";
import { Documents } from "./documents";
import { Notes } from "./notes";

export const CaseDetails = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const {
    data: caseData,
    isLoading,
    isError,
  } = useGetCaseByIdQuery(id ?? "", { skip: !id });

  const statusChipType: {
    type: "success" | "warning" | "error" | "info";
    label: string;
  } =
    caseData?.status === "Open"
      ? { type: "info", label: "Open" }
      : caseData?.status === "In Progress"
        ? { type: "warning", label: "In Progress" }
        : caseData?.status === "Blocked"
          ? { type: "error", label: "Blocked" }
          : { type: "success", label: "Closed" };

  if (!id) {
    return (
      <CustomTypography
        variant="body1"
        customStyles={{ color: "grayscale.600", mt: 2 }}
      >
        No case selected. Please select a case from the list.
      </CustomTypography>
    );
  }

  if (isLoading) {
    return (
      <CustomTypography
        variant="body1"
        customStyles={{ color: "grayscale.600", mt: 2 }}
      >
        Loading case details...
      </CustomTypography>
    );
  }

  if (isError || !caseData) {
    return (
      <CustomTypography
        variant="body1"
        customStyles={{ color: "error.main", mt: 2 }}
      >
        Failed to load case details. Please try again.
      </CustomTypography>
    );
  }

  return (
    <>
      <StackLayout customStyles={{ width: "fit-content", mt: 2 }}>
        <CustomTypography
          variant="xsBold"
          customStyles={{
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "grayscale.800",
            mb: 1,
          }}
        >
          {caseData.caseId ?? caseData.id}
        </CustomTypography>
        <ChipStatus
          label={statusChipType?.label}
          type={statusChipType?.type}
          size="medium"
          shape="fullRounded"
          sx={{ width: "100%" }}
        />
      </StackLayout>
      <ContainerGridLayout spacing={2}>
        <ItemGridLayout
          xs={12}
          md={6}
          container
          customStyles={{ height: "fit-content" }}
        >
          <TechAccountIssue caseData={caseData} />
          <AttachedTransactions caseData={caseData} caseId={id ?? ""} />
          <CaseHistory caseId={caseData.id} />
        </ItemGridLayout>
        <ItemGridLayout
          xs={12}
          md={6}
          container
          customStyles={{ height: "fit-content" }}
        >
          <NextFollowup caseData={caseData} />
          <Documents caseData={caseData} />
          <Notes caseData={caseData} />
        </ItemGridLayout>
      </ContainerGridLayout>
    </>
  );
};
