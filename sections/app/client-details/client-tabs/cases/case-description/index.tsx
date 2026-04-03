"use client";

import {
    BoxLayout,
    Button,
    ChipStatus,
    CommonCard,
    CustomTypography,
    EditIcon,
    FormProvider,
    IconButton,
    StackLayout,
    TextEditor,
} from "@root/components";
import CustomIconButton from "@root/components/buttons/IconButton";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AttachedTransactions } from "../attached-transactions";
import type { CaseRow } from "../cases.data";
import { CaseHistory } from "./case-history";
import { ChangeStatusModal } from "./change-status-modal";
import { CurrentAssigneeModal } from "./current-assignee-modal";

interface CaseDescriptionProps {
    caseData?: CaseRow | null;
}

const statusChipTypeMap = {
    Open: "warning",
    "In Progress": "info",
    Blocked: "error",
    Closed: "success",
} as const;

export const CaseDescription = ({ caseData }: CaseDescriptionProps) => {
    const [isEditMode, setIsEditMode] = useState(false);
    const [isChangeStatusOpen, setIsChangeStatusOpen] = useState(false);
    const [isAssigneeModalOpen, setIsAssigneeModalOpen] = useState(false);
    const [localDescription, setLocalDescription] = useState(caseData?.description ?? "");
    const [localStatus, setLocalStatus] = useState<CaseRow["status"]>(caseData?.status ?? "Open");
    const [localAssignee, setLocalAssignee] = useState(caseData?.assignedTo ?? "Unassigned");

    useEffect(() => {
        if (caseData) {
            setLocalDescription(caseData.description ?? "");
            setLocalStatus(caseData.status ?? "Open");
            setLocalAssignee(caseData.assignedTo ?? "Unassigned");
        }
    }, [caseData]);

    const title = caseData?.title ?? caseData?.caseId ?? "Case";
    const description = caseData?.description ?? "";
    const status = localStatus;
    const assignee = localAssignee;
    const statusChipType = statusChipTypeMap[status] ?? "warning";

    const formMethods = useForm({
        defaultValues: { description: description },
        mode: "onChange",
    });

    const { handleSubmit, reset, setValue } = formMethods;

    const handleEditClick = () => {
        setValue("description", localDescription || description);
        setIsEditMode(true);
    };

    const handleCancelEdit = () => {
        reset({ description: localDescription || description });
        setIsEditMode(false);
    };

    const handleUpdateDescription = handleSubmit((data) => {
        setLocalDescription(data.description);
        setIsEditMode(false);
        // TODO: API integration
    });

    const handleChangeStatusSubmit = () => {
        // TODO: API integration
        setIsChangeStatusOpen(false);
    };

    const handleAssigneeSubmit = () => {
        // TODO: API integration
        setIsAssigneeModalOpen(false);
    };

    return (
        <StackLayout spacing={1}>
            <StackLayout direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="space-between" alignItems="flex-start" flexWrap="wrap">
                <StackLayout direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                    <CustomTypography
                        variant={"h5"}
                        customStyles={{
                            fontWeight: 700,
                            color: "grayscale.800",
                        }}
                    >
                        {title}
                    </CustomTypography>
                    <StackLayout direction="row" alignItems="center" spacing={0.5}>
                        <ChipStatus
                            label={status}
                            type={statusChipType}
                            size="small"
                            shape="fullRounded"
                            backgroundColor={statusChipType === "warning" ? "warning.100" : undefined}
                            textColor={statusChipType === "warning" ? "warning.700" : undefined}
                        />
                        <IconButton
                            icon={<EditIcon iconColor="primary.main" />}
                            onClick={() => setIsChangeStatusOpen(true)}
                        />
                    </StackLayout>
                </StackLayout>
                <StackLayout direction="row" alignItems="center" spacing={0.5}>
                    <CustomTypography variant="body2" customStyles={{ color: "grayscale.800" }}>
                        Assigned to
                    </CustomTypography>
                    <ChipStatus
                        label={assignee}
                        type={statusChipType}
                        size="small"
                        shape="fullRounded"
                        backgroundColor={statusChipType === "warning" ? "warning.100" : undefined}
                        textColor={statusChipType === "warning" ? "warning.700" : undefined}
                    />

                    <IconButton
                        icon={<EditIcon iconColor="primary.main" />}
                        onClick={() => setIsAssigneeModalOpen(true)}
                    />
                </StackLayout>
            </StackLayout>

            <CommonCard disableScroll customStyles={{ mt: 0, border: "1px solid #D1D5DB", width: "100%" }}>
                <StackLayout direction="row" justifyContent="space-between" alignItems="center" customStyles={{ width: "100%" }}>
                    <CustomTypography
                        variant="h6"
                        customStyles={{
                            fontWeight: 600,
                            color: "grayscale.800",
                        }}
                    >
                        Description
                    </CustomTypography>
                    {!isEditMode && (
                        <CustomIconButton
                            icon={<EditIcon iconColor="primary.main" />}
                            onClick={handleEditClick}
                        />
                    )}
                </StackLayout>

                {isEditMode ? (
                    <FormProvider methods={formMethods} onSubmit={handleUpdateDescription}>
                        <StackLayout spacing={2}>
                            <TextEditor
                                name="description"
                                placeholder="Enter description..."
                                height="180px"
                            />
                            <StackLayout direction="row" spacing={1} justifyContent="flex-end">
                                <Button variant="outlined" onClick={handleCancelEdit} sx={{ textTransform: "uppercase" }}>
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    onClick={handleUpdateDescription}
                                    sx={{ bgcolor: "primary.main", textTransform: "uppercase" }}
                                >
                                    Update
                                </Button>
                            </StackLayout>
                        </StackLayout>
                    </FormProvider>
                ) : (
                    <BoxLayout
                        customStyles={{
                            color: "grayscale.800",
                            fontSize: "1rem",
                            lineHeight: 1.5,
                            "& p": { margin: 0 },
                            "& p + p": { marginTop: 1 },
                        }}
                        dangerouslySetInnerHTML={{
                            __html: localDescription || description || "No description",
                        }}
                    />
                )}

            </CommonCard>

            {/* History */}
            <AttachedTransactions />
            <CaseHistory />

            {/* Attached Transactions */}


            <ChangeStatusModal
                open={isChangeStatusOpen}
                onClose={() => setIsChangeStatusOpen(false)}
                currentStatus={status}
                onSubmit={(data) => {
                    if (data.status && ["Open", "In Progress", "Blocked", "Closed"].includes(data.status.label)) {
                        setLocalStatus(data.status.label as CaseRow["status"]);
                    }
                    handleChangeStatusSubmit();
                }}
            />

            <CurrentAssigneeModal
                open={isAssigneeModalOpen}
                onClose={() => setIsAssigneeModalOpen(false)}
                currentAssignee={assignee}
                currentAssigneeEmail={caseData?.assignedToEmail}
                currentAssigneeRole={caseData?.assignedToRole}
                onSubmit={(data) => {
                    if (data.assignee) {
                        setLocalAssignee(data.assignee.label.split(" (")[0] || data.assignee.label);
                    }
                    handleAssigneeSubmit();
                }}
            />
        </StackLayout>
    );
};
