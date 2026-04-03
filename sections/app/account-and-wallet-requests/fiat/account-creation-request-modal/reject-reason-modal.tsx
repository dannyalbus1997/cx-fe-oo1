import { useForm } from "react-hook-form";
import {
    BoxLayout,
    RHFTextField,
    FormProvider,
    CustomModal,
} from "@root/components";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useTheme } from "@mui/material";

interface RejectReasonModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (reason: string) => void;
}

const schema = Yup.object().shape({
    reason: Yup.string()
        .required("Details/Reason is required")
        .min(10, "Reason must be at least 10 characters"),
});

export const RejectReasonModal = ({
    open,
    onClose,
    onSubmit,
}: RejectReasonModalProps) => {
    const theme = useTheme();
    const methods = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            reason: "",
        },
    });

    const { handleSubmit, reset } = methods;

    const handleFormSubmit = (data: { reason: string }) => {
        onSubmit(data.reason);
        reset();
    };

    const handleCancel = () => {
        reset();
        onClose();
    };

    return (
        <CustomModal
            open={open}
            onClose={handleCancel}
            title="Reject"
            acceptText="Confirm"
            rejectText="Cancel"
            onAccept={handleSubmit(handleFormSubmit)}
            onReject={handleCancel}
            maxWidth="sm"
            acceptButtonProps={{
                sx: {
                    bgcolor: theme.palette.primary.main,
                    "&:hover": { bgcolor: theme.palette.primary.dark }
                },
            }}
        >
            <BoxLayout sx={{ mt: 2 }}>
                <FormProvider methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
                    <RHFTextField
                        name="reason"
                        label="Rejection Reason"
                        placeholder="Write reason here..."
                        multiline
                        minRows={4}
                        required
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                backgroundColor: theme.palette.common.white,
                            }
                        }}
                    />
                </FormProvider>
            </BoxLayout>
        </CustomModal>
    );
};

export default RejectReasonModal;
