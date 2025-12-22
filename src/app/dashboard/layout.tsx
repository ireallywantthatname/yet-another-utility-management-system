import { cookies } from "next/headers";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardBottomNav } from "@/components/dashboard/dashboard-bottom-nav";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="font-semibold">Utility Management System</div>
        </header>
        <main className="flex-1 p-4 pb-25 md:pb-4">{children}</main>
        <DashboardBottomNav />
      </SidebarInset>
    </SidebarProvider>
  );
}
