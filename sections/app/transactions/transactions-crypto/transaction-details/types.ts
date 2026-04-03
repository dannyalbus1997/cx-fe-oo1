export interface HistoryItem {
  id: number;
  title: string;
  comments: string[];
  author: string;
  timestamp: string;
}

export interface UploadDocumentFormValues {
  document: FileList | File[] | null;
}
