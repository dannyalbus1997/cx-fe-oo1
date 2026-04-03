import { paths } from "@root/path";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const useAdminRole = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);

  const handleAddRole = () => {
    router.push(paths.settings.RolesPermissions);
  };

  return {
    activeTab,
    setActiveTab,
    handleAddRole,
  };
};
