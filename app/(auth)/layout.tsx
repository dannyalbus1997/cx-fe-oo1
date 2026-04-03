"use client";

import { withGuestGuard } from "@root/hoc/with-guest-guard";

function RegistrationPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
export default withGuestGuard(RegistrationPageLayout);
// export default RegistrationPageLayout;