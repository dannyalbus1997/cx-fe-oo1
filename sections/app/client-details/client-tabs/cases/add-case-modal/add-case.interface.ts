import type { AddCaseForm } from "../cases.data";

export interface AddCaseModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit?: (data: AddCaseForm) => void;
}
export const addCaseDefaultValues: AddCaseForm = {
    title: "",
    caseType: null,
    description: "",
    assignee: null,
};