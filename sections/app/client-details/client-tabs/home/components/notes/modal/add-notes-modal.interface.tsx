export interface AddNoteForm {
    note: string;
}

export interface ViewNoteContent {
    note: string;
}

export interface UseAddNoteModalProps {
    open: boolean;
    companyId?: string;
    onSuccess?: () => void;
    viewContent?: ViewNoteContent | null;
}

export interface AddNoteModalProps extends UseAddNoteModalProps {
    onClose: () => void;
}


