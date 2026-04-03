"use client";

import { useCallback } from "react";
import * as Yup from "yup";
import { useFormLib } from "@root/utils/hooks/use-form-lib";

export interface AssignToFormData {
    assignTo: { id: string; firstName?: string; lastName?: string; email?: string; role?: { name: string } } | null;
    reasonForChange: string;
}

export const assignToValidationSchema = Yup.object().shape({
    assignTo: Yup.object()
        .shape({ id: Yup.string().required() })
        .required("Account manager is required"),
    reasonForChange: Yup.string().nullable(),
}) as Yup.ObjectSchema<AssignToFormData>;

interface UseAssignManagerModalProps {
    onClose: () => void;
    onAccept: (data: AssignToFormData) => void;
}

export const useAssignManagerModal = ({
    onClose,
    onAccept,
}: UseAssignManagerModalProps) => {
    const methods = useFormLib({
        defaultValues: {
            assignTo: null,
            reasonForChange: "",
        },
        validationSchema: assignToValidationSchema,
    });

    const handleSubmit = useCallback(
        (data: AssignToFormData) => {
            onAccept(data);
        },
        [onAccept]
    );

    const handleClose = useCallback(() => {
        methods.reset();
        onClose();
    }, [methods, onClose]);

    return {
        methods,
        handleSubmit,
        handleClose,
    };
};

