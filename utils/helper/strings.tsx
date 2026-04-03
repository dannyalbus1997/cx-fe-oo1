import { RANDOM_STRINGS } from "../constants";

export const formatCountLabel = (items?: any[], label: string = "Contacts") => {
  const len = items?.length ?? 0;
  if (len === 0) return `${label}: 0`;
  if (len < 10) return `${label}: 0${len}`;
  return `${label}: ${len}`;
};

export const toTitleCase = (status: string): string => {
  if (!status) return "";

  return status
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const convertToTitleCase = (type: string) => {
  if (!type) return "";
  return type
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char?.toUpperCase());
};

export const convertToLowerCase = (type: string) => {
  if (!type) return "";
  return type
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char?.toLowerCase());
};

export const convertToCamelCase = (type: string) => {
  if (!type || typeof type !== "string") return "";
  return type?.charAt(0)?.toUpperCase() + type?.slice(1)?.toLowerCase();
};

export const truncateText = (text = "---", sliceLimit = 20) => {
  return text?.length > sliceLimit
    ? `${text?.slice?.(0, sliceLimit)} ...`
    : text;
};

export const isValidUrl = (string: string) => {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
};

export const replaceSpaceWithSep = (string: any, sep: any = "_") =>
  string?.replace(/ /g, sep);

export const generateRandomText = (
  character = RANDOM_STRINGS?.ALPHA_NUMERIC_FAV_SPECIALS,
  length = 8,
) => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += character?.charAt(
      Math?.floor(Math?.random() * character?.length),
    );
  }
  return result;
};

const hashStringToInt = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  return Math.abs(hash);
};

export const generateColorFromName = (id: string) => {
  const hash = hashStringToInt(id);
  const hue = hash % 360;
  const saturation = 60 + (hash % 30);
  const lightness = 50 + (hash % 10);

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export const capitalizeFirstLetter = (type: string, sep: any = "_") => {
  return type
    ?.split(sep)
    ?.map(
      (word: string) =>
        word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase(),
    )
    ?.join("  ");
};


export const extractShortId = (id: string | null | undefined): string => {
  if (!id || typeof id !== "string") return "";
  const firstDashIndex = id.indexOf("-");
  return firstDashIndex !== -1 ? id.substring(0, firstDashIndex) : id;
};

export const createUniqueShortIdGenerator = () => {
  const usedIds = new Set<string>();
  const idCounters = new Map<string, number>();

  return (id: string | null | undefined): string => {
    if (!id || typeof id !== "string") return "";

    const shortId = extractShortId(id);

    if (!usedIds.has(shortId)) {
      usedIds.add(shortId);
      return shortId;
    }

    // If collision, append a counter
    const counter = (idCounters.get(shortId) || 0) + 1;
    idCounters.set(shortId, counter);
    const uniqueId = `${shortId}-${counter}`;
    usedIds.add(uniqueId);

    return uniqueId;
  };
};
