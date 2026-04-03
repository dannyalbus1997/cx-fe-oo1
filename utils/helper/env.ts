import { BASE_FE_URL } from "../config/env";

export const generateFeUrl = (pathUrl?: string | undefined) => {
  if (!pathUrl) return undefined;
  return `${BASE_FE_URL}/${pathUrl}`;
};
