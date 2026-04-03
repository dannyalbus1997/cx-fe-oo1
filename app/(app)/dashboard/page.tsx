"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Box } from "@mui/material";
import { usePageHeader } from "@root/contexts/page-header-context";
import { UserRoles } from "@root/enums/user-roles.enum";
import { SuperAdminDashboard } from "@root/sections/app/dashboard/super-admin";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";
import { CompanyOwnerDashboard } from "@root/sections/app/dashboard/company-owner";

 function Page() {
  const { setTitle, setSubtitle } = usePageHeader();
  const userRole = useSelector((state: any) => state.auth?.user?.role?.slug);

  useEffect(() => {
    setTitle("Dashboard");
    setSubtitle(
      `Welcome back, ${userRole === UserRoles.SUPER_ADMIN ? "Super Admin" : "Company Admin"} • B2B Operations`
    );
  }, [setTitle, setSubtitle,userRole]);

  return (
    <Box sx={{ py: 3,bgcolor: "background.default" }}>
      {userRole === UserRoles.SUPER_ADMIN ? <SuperAdminDashboard /> : <CompanyOwnerDashboard />}
    </Box>
  );
}
export default SumsubVarficationGuard(Page);