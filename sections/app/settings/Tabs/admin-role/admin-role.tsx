"use client";

import {
  HorizontalTabs,
  ChildrenCard,
  BoxLayout,
} from "@root/components";
import { useAdminRole } from "./use-admin-role";
import SuperAdminTab from "./super-admin/super-admin-tab";
import CompanyOwnerTab from "./company-owner/company-owner-tab";

const AdminRole = () => {
  const { activeTab, setActiveTab, handleAddRole } = useAdminRole();

  return (
    <ChildrenCard
      title="Roles"
      actionBtn={true}
      actionBtnTitle="Add Role"
      subtitle="Configure personalised roles for precise access and responsibility control."
      actionBtnProps={{
        variant: "contained",
        sx: { width: { xs: "100%", sm: "auto" } },
        onClick: handleAddRole,
      }}
    >
      <BoxLayout customStyles={{ width: "100%" }}>
        <BoxLayout
          customStyles={{
            width: "100%",
            "& .tab_wrapper": {
              width: "100%",
              display: "block !important",
            },
            "& ._root": {
              width: "100%",
            },
            "& .tab_root": {
              color: "grayscale.500",
              padding: { xs: "12px 16px", sm: "16px 32px" },
              "&:hover": {
                color: "grayscale.500",
                backgroundColor: "transparent",
              },
              "&._selected": {
                color: "grayscale.800",
                fontWeight: 700,
                fontSize: "16px",
                "&:hover": {
                  color: "grayscale.800",
                },
              },
            },
          }}
        >
          <HorizontalTabs
            tabsArray={["Super Admin", "Company Owner"]}
            index={activeTab}
            onChange={(newValue) => setActiveTab(newValue)}
          >
            <SuperAdminTab />
            <CompanyOwnerTab />
          </HorizontalTabs>
        </BoxLayout>
      </BoxLayout>
    </ChildrenCard>
  );
};

export default AdminRole;
