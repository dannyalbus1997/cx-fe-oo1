export const calculateTimeDuration = (start: string, end: string) => {
  if (!start || !end) return "N/A";

  const [startHour, startMinute] = start?.split(":")?.map(Number);
  const [endHour, endMinute] = end?.split(":")?.map(Number);

  const startDate = new Date();
  startDate?.setHours(startHour, startMinute, 0, 0);

  const endDate = new Date();
  endDate?.setHours(endHour, endMinute, 0, 0);

  if (endDate <= startDate) {
    endDate?.setDate(endDate?.getDate() + 1);
  }

  const diffMs = endDate?.getTime() - startDate?.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return diffMinutes > 0
    ? `${diffHours} hrs ${diffMinutes} mins`
    : `${diffHours} hrs`;
};

export function calculateDurationToHHMMSS(minutes: any) {
  const totalSeconds = minutes * 60;
  const h = Math?.floor(totalSeconds / 3600);
  const remainingSeconds = totalSeconds % 3600;
  const m = Math?.floor(remainingSeconds / 60);
  const s = remainingSeconds % 60;
  const pad = (num: number) => String(num)?.padStart(2, "0");

  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
