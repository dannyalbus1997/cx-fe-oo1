import RegistrationPageLayout from "@root/layouts/auth/registration";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RegistrationPageLayout>{children}</RegistrationPageLayout>;
}
