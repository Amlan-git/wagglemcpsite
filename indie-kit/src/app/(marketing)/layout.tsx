import FooterSection from "@/components/sections/footer-1";
import { Header } from "@/components/layout/header";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen w-full overflow-x-hidden flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">{children}</main>
      <FooterSection />
    </div>
  );
}
