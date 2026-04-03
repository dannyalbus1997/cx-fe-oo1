import NewAuthPagesLayout from "@root/layouts/auth/new-auth-pages";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <NewAuthPagesLayout>{children}</NewAuthPagesLayout>;
}
