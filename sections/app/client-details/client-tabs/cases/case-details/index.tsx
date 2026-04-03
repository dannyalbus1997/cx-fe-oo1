import { ChipStatus, CommonCard, ContainerGridLayout, CustomTypography, ItemGridLayout, StackLayout } from "@root/components";
import { useSearchParams } from "next/navigation";
import { CaseDescription } from "../case-description";
import { CASES_TABLE_DATA } from "../cases.data";
import { Documents } from "../documents";
import { NextFollowup } from "../next-followup";
import { Notes } from "../notes";

export const CaseDetails = () => {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const caseData = CASES_TABLE_DATA.find((c: any) => c.id === id);
    const followupDate = caseData?.followup?.split(" ")[0] ?? "";


    const statusChipType =
        caseData?.status === "Open"
            ? "warning"
            : caseData?.status === "In Progress"
                ? "info"
                : caseData?.status === "Blocked"
                    ? "error"
                    : "success";

    return (
        <ContainerGridLayout spacing={2}>
            <ItemGridLayout xs={12} >
                <StackLayout direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                    <StackLayout>
                        <CustomTypography
                            variant="xsBold"
                            customStyles={{
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "grayscale.800",
                                mb: 1,
                            }}
                        >
                            {id}
                        </CustomTypography>
                        <ChipStatus
                            label={caseData?.status ?? "Open"}
                            type={statusChipType}
                            size="medium"
                            shape="fullRounded"
                            sx={{ width: "100%" }}
                        />
                    </StackLayout>
                    <NextFollowup date={followupDate} remarks={"Remarks"} />
                </StackLayout>
            </ItemGridLayout>
            <ItemGridLayout xs={12} md={6}>
                <CommonCard>
                    <CaseDescription caseData={caseData ?? undefined} />
                </CommonCard>
            </ItemGridLayout>
            <ItemGridLayout xs={12} md={6}>
                <Documents />
                <Notes />
            </ItemGridLayout>
        </ContainerGridLayout>
    );
};
