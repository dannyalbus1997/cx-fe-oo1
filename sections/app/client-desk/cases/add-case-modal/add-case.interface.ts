import type { AddCaseForm } from "../cases.data";

export interface AddCaseModalProps {
  open: boolean;
  onClose: () => void;
  userRole: string;
}
export const addCaseDefaultValues: AddCaseForm = {
  client: null,
  caseType: null,
  title: "",
  description: "",
  attachment: "",
  assignee: null,
  isShared: false,
};