import { MEDIA_TYPE_CHECK } from "../constants";

export const isImage = (string: any = "") =>
  MEDIA_TYPE_CHECK?.IMAGE.test(string);

export const isVideo = (string: any = "") =>
  MEDIA_TYPE_CHECK?.VIDEO.test(string);
