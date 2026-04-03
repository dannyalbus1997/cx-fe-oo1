"use client";
import { usePageHeader } from "@root/contexts/page-header-context";
import { UserRoles } from "@root/enums/user-roles.enum";
import { UserAccounts } from "@root/sections/app/users-accounts";
import { Accounts } from "@root/sections/app/accounts";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import SumsubVarficationGuard from "@root/guards/sumsub-verification-guard";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();

  useEffect(() => {
    setTitle("Accounts");
    setSubtitle("Manage, activate, and oversee all accounts");
  }, [setTitle, setSubtitle]);
  const { user } = useSelector((state: any) => state.auth);
  const userRole = user?.role?.slug;
  // return <UserAccounts />;
  return userRole === UserRoles.SUPER_ADMIN ? <Accounts /> : <UserAccounts />;
};

export default SumsubVarficationGuard(Page);
