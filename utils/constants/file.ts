export const MAX_FILES_SIZE = {
  GLOBAL_MAX_SIZE: 20 * 1024 * 1024,
  L_AND_D_SETTINGS_CONTENT: 1.5 * 1024 * 1024,
};

export const ACCEPT_FILE_TYPE = {
  "image/png": [".png", ".PNG"],
  "image/jpeg": [".jpg", ".jpeg", ".JPG", ".JPEG"],
  "application/pdf": [".pdf", ".PDF"],
  "application/msword": [".doc", ".DOC"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
    ".DOCX",
  ],
  "application/vnd.ms-excel": [".xls", ".XLS"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
    ".XLSX",
  ],
  "application/vnd.ms-powerpoint": [".ppt", ".PPT"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    ".pptx",
    ".PPTX",
  ],
  "video/mp4": [".mp4", ".MP4"],
  "video/webm": [".webm", ".WEBM"],
  "text/csv": [".csv", ".CSV"],
};

export const DOWNLOAD_FILE_TYPE = {
  PDF: "PDF",
  PNG: "PNG",
};

export const ATTACHMENT_FILE_TYPE = {
  PDF: "pdf",
  XLS: "xls",
  DOC: "doc",
  DOCX: "docx",
  CSV: "csv",
};

export const EXPORT_TYPE = {
  CSV: "CSV",
  XLS: "XLSX",
  PDF: "PDF",
  ZIP: "ZIP",
  DOC: "DOC",
  DOCX: "DOCX",
  JPG: "JPG",
  JPEG: "JPEG",
  PNG: "PNG",
  GIF: "GIF",
  WEBP: "WEBP",
  SVG: "SVG",
};

export const EXPORT_FILE_TYPE: any = {
  [EXPORT_TYPE?.CSV]: "text/csv",
  [EXPORT_TYPE?.XLS]:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  [EXPORT_TYPE?.PDF]: "application/pdf",
  [EXPORT_TYPE?.ZIP]: "application/zip",
  [EXPORT_TYPE?.DOC]: "application/msword",
  [EXPORT_TYPE?.DOCX]:
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  [EXPORT_TYPE?.JPG]: "image/jpeg",
  [EXPORT_TYPE?.JPEG]: "image/jpeg",
  [EXPORT_TYPE?.PNG]: "image/png",
  [EXPORT_TYPE?.GIF]: "image/gif",
  [EXPORT_TYPE?.WEBP]: "image/webp",
  [EXPORT_TYPE?.SVG]: "image/svg+xml",
};

export const IMPORT_FILE_TYPE = {
  CSV: "CSV",
};

export const FILE_SIZE_UNITS = {
  B: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
};

export const IFRAME_VIEWER_FILES_TYPES = {
  OFFICE_FILES: ["doc", "docx", "xls", "xlsx", "ppt", "pptx", "msword"],
  PDF: "pdf",
  CSV: "csv",
  IMAGE_FILES: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
};
