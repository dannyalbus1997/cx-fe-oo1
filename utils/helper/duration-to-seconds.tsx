export const convertDurationToSeconds = (duration: any) => {
  if (!duration) return 0;

  if (typeof duration === "object" && duration?.value && duration?.unit) {
    if (duration?.unit === "minute") return duration?.value * 60;
    if (duration?.unit === "hour") return duration?.value * 60 * 60;
    return 0;
  }

  if (typeof duration === "number") return duration * 60;
  if (typeof duration === "string") {
    const [value, unitRaw] = duration?.split(" ");
    const unit = unitRaw?.toLowerCase();
    const numericValue = parseInt(value, 10);

    if (unit?.includes("minute")) {
      return numericValue * 60;
    } else if (unit?.includes("hour")) {
      return numericValue * 60 * 60;
    } else {
      return 0;
    }
  }
  return 0;
};

export const convertSecondsToDuration = (seconds: number) => {
  if (!seconds || isNaN(seconds)) return "0 minutes";

  const hours = Math?.floor(seconds / 3600);
  const minutes = Math?.floor((seconds % 3600) / 60);

  if (hours && minutes) {
    return `${hours} Hour${hours > 1 ? "s" : ""} ${minutes} Minute${minutes > 1 ? "s" : ""}`;
  } else if (hours) {
    return `${hours} Hour${hours > 1 ? "s" : ""}`;
  } else {
    return `${minutes} Minute${minutes > 1 ? "s" : ""}`;
  }
};
