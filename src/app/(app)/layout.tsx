import  AppNavbar  from "@/components/app/AppNavbar";
import { AppFooter } from "@/components/app/AppFooter";

// Layout des pages connectées : navbar « délégueur » + footer, fond gris clair
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">
      <AppNavbar />
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  );
}