interface User {
    firstName: string;
    lastName: string;
    middleName?: string | null;
}

export interface Note {
    note: string;
    creator: User;
    updatedAt: string;
}

export interface NotesCardProps {
    onAddNoteClick?: () => void;
    onViewNoteClick?: (note: Note) => void;
}
