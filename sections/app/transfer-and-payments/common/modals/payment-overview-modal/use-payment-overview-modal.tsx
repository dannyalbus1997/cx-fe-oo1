export const usePaymentOverviewModal = () => {
  const formatDate = (date: any): string => {
    if (!date) return "-";
    if (date instanceof Date) {
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    }
    if (typeof date === "string") {
      return date;
    }
    return "-";
  };

  const formatMonthYear = (date: any): string => {
    if (!date) return "-";
    if (date instanceof Date) {
      return date.toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      });
    }
    if (typeof date === "string") {
      return date;
    }
    return "-";
  };

  const formatTime = (time: any): string => {
    if (!time) return "-";
    if (time instanceof Date) {
      return time.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (typeof time === "string") {
      return time;
    }
    return "-";
  };
  return {
    formatTime,
    formatDate,
    formatMonthYear,
  };
};


