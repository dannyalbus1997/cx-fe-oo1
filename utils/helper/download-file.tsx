import { EXPORT_FILE_TYPE, EXPORT_TYPE } from "../constants";

export const downloadFile = (
  blob: Blob,
  name: string,
  type: string = EXPORT_FILE_TYPE?.[EXPORT_TYPE?.PDF],
) => {
  const url = window?.URL?.createObjectURL?.(new Blob([blob], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  URL.revokeObjectURL(url);
  link.remove();
};

export const simpleDownloadFile = (url: string, name: string): void => {
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
};
