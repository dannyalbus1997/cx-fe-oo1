export const statusOptions = [
  { _id: "1", label: "INPROGRESS" },
  { _id: "2", label: "COMPLETED" },
  { _id: "2", label: "REJECTED" },
];

export const transferTypeOptions = [
  { _id: "1", label: "received" },
  { _id: "2", label: "sent" },
];

export const filtersDefaultValues = (params: any) => {
  let dateCreated = null;
  if (params?.dateFrom || params?.dateTo) {
    dateCreated = {
      startDate: params?.dateFrom ? new Date(params.dateFrom) : null,
      endDate: params?.dateTo ? new Date(params.dateTo) : null,
      key: "selection",
    };
  }

  let status = null;
  if (params?.status) {
    const statusOption = statusOptions.find(
      (opt) => opt.label === params.status || opt._id === params.status
    );
    status = statusOption || params.status;
  }

  let transferType = null;
  if (params?.transferDirection) {
    const transferOption = transferTypeOptions.find(
      (opt) => opt.label === params.transferDirection || opt._id === params.transferDirection
    );
    transferType = transferOption || params.transferDirection;
  }

  return {
    status,
    transferType,
    dateCreated,
  };
};