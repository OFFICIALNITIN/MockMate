import AppSidebar from "@/components/sidebar/AppSidebar";

import MainContent from "./MainContent";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Route, Routes } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarProvider>
        <AppSidebar />
        <Routes>
          <Route path="/" element={<MainContent />} />
        </Routes>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
