export const senderDetails = [
  { label: "Account Title", value: "Cameron Willi" },
  { label: "Account", value: "56127854" },
  { label: "IBAN", value: "GB70SEOU09870010424974" },
  { label: "BIC", value: "SEOUGB21" },
];

export const getStatusColor = (status: string | undefined): string => {
  if (!status) return "grayscale.600";
  const statusLower = status.toLowerCase();
  if (statusLower === "completed" || statusLower === "approved")
    return "success.main";
  if (
    statusLower === "pending" ||
    statusLower === "inprogress" ||
    statusLower === "in review"
  )
    return "warning.main";
  if (statusLower === "rejected" || statusLower === "failed")
    return "error.main";
  return "grayscale.600";
};
