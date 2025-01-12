import AppSidebar from "@/components/sidebar/AppSidebar";

import MainContent from "./MainContent";
import { SidebarProvider } from "@/components/ui/sidebar";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarProvider>
        <AppSidebar />
        <MainContent />
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
