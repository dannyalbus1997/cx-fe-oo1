export const getTransactionStatusColor = (status: string | undefined): string => {
  if (!status) return "grayscale.600";
  const statusLower = status.toLowerCase();
  if (statusLower === "completed" || statusLower === "approved")
    return "success.main";
  if (
    statusLower === "pending" ||
    statusLower === "inprogress" ||
    statusLower === "in progress" ||
    statusLower === "in review"
  )
    return "warning.main";
  if (statusLower === "rejected" || statusLower === "failed" || statusLower === "on hold")
    return "error.main";
  return "grayscale.600";
};
