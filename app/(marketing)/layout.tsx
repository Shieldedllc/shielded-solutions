import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bcn bcn-grain relative min-h-screen">
      {/* Paint the document background dark on marketing routes so the
          browser overscroll / rubber-band area isn't the root white body.
          Scoped to this layout — admin/portal keep their light background. */}
      <style>{`html,body{background-color:#0a0c0d !important}`}</style>
      <div className="relative z-10">
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
