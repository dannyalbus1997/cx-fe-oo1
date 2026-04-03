"use client";

import { Typography, Box, Divider } from "@mui/material";
import { HorizontalTabs, VerticalTabs } from "@root/components";

// ---------------------
// ICONS
// ---------------------
import HomeIcon from "@mui/icons-material/Home";
import BadgeIcon from "@mui/icons-material/Badge";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";
import WalletIcon from "@mui/icons-material/AccountBalanceWallet";
import FolderIcon from "@mui/icons-material/Folder";

export default function TabsPage() {
  // -----------------------------
  // LEFT SIDE TABS (WITH ICONS)
  // -----------------------------
  const tabsArray = [
    { name: "Home", icon: <HomeIcon /> },
    { name: "KYC/KYB", icon: <BadgeIcon /> },
    { name: "A/C Details", icon: <AccountCircleIcon /> },
    { name: "Emails", icon: <EmailIcon /> },
    { name: "Wallets", icon: <WalletIcon /> },
    { name: "Cases", icon: <FolderIcon /> },
  ];

  // -----------------------------
  // RIGHT SIDE CONTENT
  // -----------------------------
  const data = [
    {
      id: 1,
      name: "Home",
      title:
        "Welcome to Home Tab Welcome to Home Tab Welcome to Home Tab Welcome to Home Tab Welcome to Home  TabWelcome to Home TabWelcome to Home TabWelcome to Home Welcome to Home Tab Welcome to Home Tab Welcome to Home Tab Welcome to Home Tab Welcome to Home  TabWelcome to Home TabWelcome to Home TabWelcome to Home",
    },
    { id: 2, name: "Home", title: "Quick Overview" },

    { id: 3, name: "KYC/KYB", title: "KYC Status Pending" },
    { id: 4, name: "KYC/KYB", title: "Business Verification" },

    { id: 5, name: "A/C Details", title: "Your Account Details" },

    { id: 6, name: "Emails", title: "Primary Email Verified" },
    { id: 7, name: "Emails", title: "Secondary Email Not Verified" },

    { id: 8, name: "Wallets", title: "USDT Wallet Added" },

    { id: 9, name: "Cases", title: "Open Case #23012" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="textMd"
        sx={{ mt: 1, mb: 8, color: "text.secondary", display: "block" }}
      >
        This page demonstrates both Horizontal and Vertical Tabs with icon
        support.
      </Typography>

      {/* -----------------------------
          HORIZONTAL TABS WITH ICONS
      ----------------------------- */}
      <HorizontalTabs
        tabsArray={tabsArray}
        index={0}
        iconPosition="end" // "start" for icons on left
      >
        {tabsArray.map((t, i) => (
          <Box key={i} sx={{ p: 2 }}>
            <Typography variant="h6">{t.name} Content</Typography>
          </Box>
        ))}
      </HorizontalTabs>

      <Divider sx={{ my: 8, borderColor: "divider" }} />

      {/* -----------------------------
          VERTICAL TABS
      ----------------------------- */}
      <Typography
        variant="textMd"
        sx={{ mt: 4, mb: 3, color: "text.primary", display: "block" }}
      >
        Vertical Tabs (Auto Filter Data)
      </Typography>

      <VerticalTabs
        title="Tabs"
        tabsArray={tabsArray}
        data={data}
        filterKey="name"
        index={0}
        renderContent={(filtered) => (
          <Box sx={{ p: 1 }}>
            {filtered.length === 0 ? (
              <Typography>No Data Found</Typography>
            ) : (
              filtered.map((item) => (
                <Typography key={item.id} sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
              ))
            )}
          </Box>
        )}
      />
    </Box>
  );
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// "use client";

// import { Typography, Box, Divider } from "@mui/material";
// import { HorizontalTabs, VerticalTabs } from "@root/components";

// export default function TabsPage() {
//   // -----------------------------
//   // LEFT SIDE TABS
//   // -----------------------------
//   const tabsArray = [
//     { name: "Home" },
//     { name: "KYC/KYB" },
//     { name: "A/C Details" },
//     { name: "Emails" },
//     { name: "Wallets" },
//     { name: "Cases" },
//     { name: "Transaction Documents" },
//     { name: "Invoices" },
//     { name: "Review" },
//     { name: "Logs" },
//   ];

//   // -----------------------------
//   // RIGHT SIDE CONTENT (FILTERED)
//   // -----------------------------
//   const data = [
//     { id: 1, name: "Home", title: "Welcome to Home Tab" },
//     { id: 2, name: "Home", title: "Quick Overview" },

//     { id: 3, name: "KYC/KYB", title: "KYC Status Pending" },
//     { id: 4, name: "KYC/KYB", title: "Business Verification" },

//     { id: 5, name: "A/C Details", title: "Your Account Details" },

//     { id: 6, name: "Emails", title: "Primary Email Verified" },
//     { id: 7, name: "Emails", title: "Secondary Email Not Verified" },

//     { id: 8, name: "Wallets", title: "USDT Wallet Added" },

//     { id: 9, name: "Cases", title: "Open Case #23012" },

//     { id: 10, name: "Transaction Documents", title: "Uploaded Bank Statement" },

//     { id: 11, name: "Invoices", title: "Invoice #1012" },
//     { id: 12, name: "Invoices", title: "Invoice #1013" },

//     { id: 13, name: "Review", title: "Your Application Is Under Review" },

//     { id: 14, name: "Logs", title: "Activity Log Loaded" },
//   ];

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography
//         variant="textMd"
//         sx={{ mt: 2, mb: 10, color: "text.secondary" }}
//       >
//         This page will display All tabs. Add your tabs here.
//       </Typography>

//       {/* -----------------------------
//           HORIZONTAL TABS
//       ----------------------------- */}
//       <HorizontalTabs tabsArray={tabsArray} index={0} iconPosition="end">
//         {tabsArray.map((t, i) => (
//           <div key={i}>{t.name} Content</div>
//         ))}
//       </HorizontalTabs>

//       <Divider
//         sx={{
//           borderColor: "divider",
//           my: 10,
//           color: "divider",
//           borderWidth: 1,
//         }}
//       />

//       {/* -----------------------------
//           VERTICAL TABS
//       ----------------------------- */}
//       <Typography
//         variant="textMd"
//         sx={{ mt: 10, mb: 5, color: "text.primary", display: "block" }}
//       >
//         Vertical Tabs
//       </Typography>

//       <VerticalTabs
//         title="Tabs"
//         tabsArray={tabsArray}
//         data={data}
//         filterKey="name"
//         index={0}
//         renderContent={(filtered) => (
//           <Box>
//             {filtered.length === 0 ? (
//               <Typography>No Data Found</Typography>
//             ) : (
//               filtered.map((item) => (
//                 <Typography key={item.id} sx={{ mb: 1 }}>
//                   {item.title}
//                 </Typography>
//               ))
//             )}
//           </Box>
//         )}
//       />
//     </Box>
//   );
// }

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// "use client";

// import { Typography, Box, Divider } from "@mui/material";
// import { HomeIcon, HorizontalTabs, VerticalTabs } from "@root/components";

// export default function TabsPage() {
//   const tabsArray = [
//     { name: "Home", },
//     { name: "KYC/KYB",  },
//     { name: "A/C Details",  },
//     { name: "Emails",  },
//     { name: "Wallets",  },
//     { name: "Cases",  },
//     { name: "Transaction Documents",  },
//     { name: "Invoices",  },
//     { name: "Review",  },
//     { name: "Logs",  },
//   ];
//   const data = [
//     { id: 1, name: "Tab 1", description: "Description 1" },
//     { id: 2, name: "Tab 2", description: "Description 2" },
//     { id: 3, name: "Tab 3", description: "Description 3" },
//     { id: 4, name: "Tab 4", description: "Description 4" },
//     { id: 5, name: "Tab 5", description: "Description 5" },
//     { id: 6, name: "Tab 6", description: "Description 6" },
//     { id: 7, name: "Tab 7", description: "Description 7" },
//     { id: 8, name: "Tab 8", description: "Description 8" },
//     { id: 9, name: "Tab 9", description: "Description 9" },
//     { id: 10, name: "Tab 10", description: "Description 10" },
//   ];
//   const renderContent = (data: any) => <div>{data.map((item: any) => <div key={item.id}>{item.name}</div>)}</div>;
//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="textMd" sx={{ mt: 2, mb: 10, color: "text.secondary" }}>
//         This page will display All tabs. Add your tabs here.
//       </Typography>
//       <HorizontalTabs
//         tabsArray={tabsArray}
//         index={0}
//         // iconPosition="start"
//       >
//         <div>Tab 1</div>
//         <div>Tab 2</div>
//         <div>Tab 3</div>
//         <div>Tab 4</div>
//         <div>Tab 5</div>
//         <div>Tab 6</div>
//         <div>Tab 7</div>
//         <div>Tab 8</div>
//         <div>Tab 9</div>
//         <div>Tab 10</div>
//       </HorizontalTabs>

//       <Divider sx={{ borderColor: "divider", my: 10, color: "divider", borderWidth: 1 }} />

//       <Typography variant="textMd" sx={{ mt: 10, mb: 5, color: "text.primary", display: "block", borderColor: "divider" }}>Vertical Tabs</Typography>
//       {/* <VerticalTabs
//         title="Tabs"
//         tabsArray={tabsArray}
//         data={data}
//         renderContent={(data) => <div>{data.map((item) => <div key={item.id}>{item.name}</div>)}</div>}
//         filterKey="name"
//         index={0}
//       /> */}
//       <VerticalTabs
//   title="Tabs"
//   tabsArray={tabsArray}
//   data={data}
//   filterKey="name"
//   index={0}
//   renderContent={(filtered) => (
//     <div>
//       {filtered.map((item) => (
//         <div key={item.id}>{item.title}</div>
//       ))}
//     </div>
//   )}
// />

//     </Box>
//   );
// }
