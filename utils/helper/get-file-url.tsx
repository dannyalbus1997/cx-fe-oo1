import { IFRAME_VIEWER_FILES_TYPES } from "../constants";

export const getFileUrl = (
  file:
    | File
    | string
    | { fileUrl?: string; s3UploadObject?: { url?: string }; url?: string }
    | null
    | undefined,
) => {
  if (!file) return null;

  if (file instanceof File) {
    return URL.createObjectURL(file);
  }
  if (typeof file === "string") {
    return file;
  }
  // Handle file objects from backend
  if (typeof file === "object") {
    return file?.fileUrl || file?.s3UploadObject?.url || file?.url || null;
  }
  return null;
};

export const isValidFileOrString = (
  value: any,
): value is File | string | null | undefined => {
  return (
    value === null ||
    value === undefined ||
    value instanceof File ||
    typeof value === "string"
  );
};

export const isValidDropdownValue = (item: any): boolean => {
  return (
    typeof item === "string" ||
    (typeof item === "object" && item !== null && item._id)
  );
};

export const getIframeViewerUrl = (fileUrl: string, fileType: any) => {
  if (!fileUrl) return "";

  if (IFRAME_VIEWER_FILES_TYPES.OFFICE_FILES.includes?.(fileType)) {
    return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;
  }

  if (fileType === IFRAME_VIEWER_FILES_TYPES.PDF) {
    return `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
  }

  if (fileType === IFRAME_VIEWER_FILES_TYPES.CSV) {
    return `https://datapreview.netlify.app/?file=${encodeURIComponent(fileUrl)}&embedded=true`;
  }

  if (IFRAME_VIEWER_FILES_TYPES.IMAGE_FILES.includes?.(fileType)) {
    return fileUrl;
  }

  return `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
};
