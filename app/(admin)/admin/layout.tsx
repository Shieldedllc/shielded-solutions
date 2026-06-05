import { Sidebar } from "@/components/admin/sidebar";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bcn flex min-h-screen bg-[var(--color-base)]">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">{children}</main>
    </div>
  );
}
