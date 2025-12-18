import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Providers } from "@/providers";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <SidebarTrigger /> {/* Hamburger menu for mobile */}
        <div className="p-4">
          <Providers>{children}</Providers>
        </div>
      </main>
    </SidebarProvider>
  );
}
