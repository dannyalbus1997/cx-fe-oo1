import AccountsIcon from "@root/assets/dashboard-icons-super-admin/accounts-icon";
import { VerticalTabs } from "@root/components";
import {
  AccountIntegrationFeeIcon,
  FeeProfileIcon,
  GroupsIcon,
  ProfileSecurityIcon,
} from "@root/components/icons";
import React from "react";
import {
  ProfileTab,
  AccountTypesTab,
  ServiceProviderTab,
  FXRatesTab,
  TeamsProfilesTab,
  AdminRoleTab,
  FeeProfilesTab,
  OnboardingFeesTab,
  SecurityTab,
  AgreementsOfferLetterTab,
} from "./Tabs";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import AccountIntegrationFee from "./Tabs/account-integration-fee/account-integration-fee";
import { UserRoles } from "@root/enums/user-roles.enum";
import { useSelector } from "react-redux";
import { Box } from "@mui/material";
// import { StatementIcon } from "@root/images";
import StatementsIcon from "@root/assets/dashboard-icons-super-admin/statements-icon";
import AccountTabs from "./Tabs/accounts/account-tabs";
import SettingAccountIcon from "@root/assets/setting/set-account-icon";

function Settings() {
  const { user } = useSelector((state: any) => state.auth);
  const userRole = user?.role?.slug;

  const superAdminTabsArray = [
    { name: "Profile", icon: <AccountsIcon /> },
    { name: "Service_Provider", icon: <AccountsIcon /> },
    { name: "Team_Profiles", icon: <GroupsIcon /> },
    { name: "Roles", icon: <GroupsIcon /> },
    {
      name: "Fee_Profiles",
      icon: <FeeProfileIcon height="20px" width="20px" />,
    },
    {
      name: "Account_Integration_Fee",
      icon: <AccountIntegrationFeeIcon height="20px" width="20px" />,
    },
  ];

  const companyAdminTabsArray = [
    { name: "Profile", icon: <AccountsIcon /> },
    { name: "Security", icon: <ProfileSecurityIcon /> },
    { name: "Accounts", icon: <SettingAccountIcon /> },
    { name: "Agreements_&_Offer_Letter", icon: <StatementsIcon /> },
  ];

  const tabsArray =
    userRole === UserRoles.SUPER_ADMIN
      ? superAdminTabsArray
      : companyAdminTabsArray;

  const renderContent = (
    filteredData: Record<string, any>[],
    activeTab: string,
  ): JSX.Element => {
    if (activeTab === "Profile") {
      return <ProfileTab />;
    }
    if (activeTab === "Security") {
      return <SecurityTab />;
    }
    if (activeTab === "Team_Profiles") {
      return <TeamsProfilesTab />;
    }
    if (activeTab === "Account_Types") {
      return <AccountTypesTab />;
    }
    if (activeTab === "Service_Provider") {
      return <ServiceProviderTab />;
    }
    if (activeTab === "FX_Rates") {
      return <FXRatesTab />;
    }
    if (activeTab === "Roles") {
      return <AdminRoleTab />;
    }
    if (activeTab === "Fee_Profiles") {
      return <FeeProfilesTab />;
    }
    if (activeTab === "Onboarding_Fees") {
      return <OnboardingFeesTab />;
    }
    if (activeTab === "Account_Integration_Fee") {
      return <AccountIntegrationFee />;
    }
    if (activeTab === "Agreements_&_Offer_Letter") {
      return <AgreementsOfferLetterTab />;
    }
    if (activeTab === "Accounts") {
      return <AccountTabs />;
    }
    return <React.Fragment />;
  };
  const searchParams = useSearchParams();
  const ActiveTab = searchParams.get("activeTab");
  const index = tabsArray.findIndex((item) => item.name === ActiveTab);
  const router = useRouter();
  return (
    <Box pt={2}>
      <VerticalTabs
        title="Settings"
        tabsArray={tabsArray}
        data={tabsArray}
        filterKey="name"
        renderContent={renderContent}
        index={index >= 0 ? index : 0}
        onChange={(value) => {
          router.push(`/settings?activeTab=${tabsArray[value].name}`);
        }}
      />
    </Box>
  );
}

export default Settings;
