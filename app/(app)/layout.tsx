"use client";
import DashboardLayout from "@root/layouts/dashboard";
import { PageHeaderProvider } from "@root/contexts/page-header-context";
import { withAuthGuard } from "@root/hoc/with-auth-guard";

 function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageHeaderProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </PageHeaderProvider>
  );
}
export default withAuthGuard(AppLayout);
// export default AppLayout;