import {
  FILE_SIZE_UNITS,
  FILE_TYPE_BASED_IMAGES,
  MAPPED_BASE_IMAGE_URL,
} from "../constants";
import { isValidUrl } from "./strings";

export const generateImage = (
  imgSrc?: any,
  BASE_IMAGE_URL?: string | undefined,
) => {
  if (!!!imgSrc) return undefined;
  if (!isValidUrl(imgSrc)) return undefined;
  if (!BASE_IMAGE_URL) return imgSrc;
  return `${MAPPED_BASE_IMAGE_URL?.[BASE_IMAGE_URL as keyof typeof MAPPED_BASE_IMAGE_URL]}/${imgSrc}`;
};

export const uploadFileMaxSize = (FILE_MAX_SIZE: any) =>
  FILE_MAX_SIZE / FILE_SIZE_UNITS?.MB;

export const maxFileSize = (sizeInBytes: number) => {
  const sizeInMB = sizeInBytes / FILE_SIZE_UNITS?.MB;
  return sizeInMB?.toFixed(2) + " MB";
};

export const formatFileSize = (fileSize = 0) => {
  const { KB, MB } = FILE_SIZE_UNITS ?? {};
  const FIXED_DECIMAL = 2;
  if (!!!fileSize) return;
  if (fileSize < KB) return fileSize + " KB";
  if (fileSize < MB) return (fileSize / KB)?.toFixed(FIXED_DECIMAL) + " MB";
  return (fileSize / MB)?.toFixed(FIXED_DECIMAL) + " GB";
};

export const getImageByType = (data: any, imageUrl = data?.fileUrl) => {
  return (
    FILE_TYPE_BASED_IMAGES?.[data?.fileType]?.src || generateImage(imageUrl)
  );
};

export const getPreviewImageByType = (data: any) => {
  const type = data?.type?.split("/")?.pop();
  return FILE_TYPE_BASED_IMAGES?.[type]?.src || URL?.createObjectURL(data);
};

export const previewImage = (image: any, fallback = "") => {
  if (!image) return fallback;
  if (image === null) return fallback;
  if (typeof image === "string") return `${image}`;
  return URL.createObjectURL(image);
};
