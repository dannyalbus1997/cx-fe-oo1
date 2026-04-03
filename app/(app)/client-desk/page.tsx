"use client";
import { useEffect } from "react";
import { usePageHeader } from "@root/contexts/page-header-context";
import { ClientDesk } from "@root/sections/app/client-desk";
import { useSelector } from "@root/store";
import { UserRoles } from "@root/enums/user-roles.enum";
import CasesTab from "@root/sections/app/client-desk/cases/cases";

const Page: React.FC = () => {
  const { setTitle, setSubtitle } = usePageHeader();
  const { user } = useSelector((state: any) => state.auth);
  const userRole = user?.role?.slug ? user?.role?.slug : "";
  useEffect(() => {
    setTitle("Client Desk");
    setSubtitle("Raise Cases and track resolutions in one place.");
  }, [setTitle, setSubtitle]);

  return userRole === UserRoles.SUPER_ADMIN ? <ClientDesk /> : <CasesTab />;
};

export default Page;
