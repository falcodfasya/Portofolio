import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "./AdminSidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex h-screen bg-dark-base overflow-hidden">
      <AdminSidebar user={session.user} />
      <div className="flex-1 flex flex-col overflow-y-auto w-full">
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
