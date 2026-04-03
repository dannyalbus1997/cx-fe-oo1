export const parseInvoiceDate = (raw?: string | null): Date | null => {
  if (!raw) return null;

  const match = raw.match(/(\d{1,2})-(\d{1,2})-(\d{4})/);
  if (match) {
    const month = Number(match[1]);
    const day = Number(match[2]);
    const year = Number(match[3]);
    if (!Number.isNaN(month) && !Number.isNaN(day) && !Number.isNaN(year)) {
      return new Date(year, month - 1, day);
    }
  }

  const fallback = new Date(raw);
  return Number.isNaN(fallback.getTime()) ? null : fallback;
};

export const parseMonthYearDate = (raw?: string | null): Date | null => {
  if (!raw) return null;
  const date = new Date(`${raw} 1`);
  return Number.isNaN(date.getTime()) ? null : date;
};

