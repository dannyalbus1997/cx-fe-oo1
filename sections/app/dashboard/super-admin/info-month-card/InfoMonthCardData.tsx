import {
  ActiveBusinessesDashboardIcon,
  PendingCasesDashboardIcon,
  RevenueDashboardIcon,
  TotalVolumeDashboardIcon
} from "@root/images";
  export const INFO_MONTH_CARD_DATA = [
    {
      id: 1,
      title: "Total Volume (GBP + EUR)",
      count: "£92.4M",
      change: "+1.35%",
      changeType: "vs last month",
      icon: TotalVolumeDashboardIcon,
      iconBgColor: "#E8D5FF", // light purple
      changeColor: "#7B2CBF", // dark purple
    },
    {
      id: 2,
      title: "Active Businesses",
      count: "1,245",
      change: "+8.2%",
      changeType: "vs last month",
      icon: ActiveBusinessesDashboardIcon,
      iconBgColor: "#FFF4CC", // light yellow
      changeColor: "#F59E0B", // yellow
    },
    {
      id: 3,
      title: "Revenue (Fees)",
      count: "£1.84M",
      change: "+5.35%",
      changeType: "vs last month",
      icon: RevenueDashboardIcon,
      iconBgColor: "#DBEAFE", // light blue
      changeColor: "#3B82F6", // blue
    },
    {
      id: 4,
      title: "Pending Cases",
      count: "23",
      change: "3",
      changeType: "vs last month",
      icon: PendingCasesDashboardIcon,
      iconBgColor: "#FEE2E2", // light red
      changeColor: "#EF4444", // red
    },
    // {
    //   id: 5,
    //   title: "Blocked Accounts",
    //   count: "07",
    //   icon: BlockedAccountsIcon,
    // },
    // {
    //   id: 6,
    //   title: "Total Accounts",
    //   count: 20,
    //   icon: TotalAccountsIcon,
    // },
  ];
  