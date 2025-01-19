import AppSidebar from "@/components/sidebar/AppSidebar";

import MainContent from "./MainContent";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Route, Routes } from "react-router-dom";
import SetupProfile from "./SetupProfile";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarProvider>
        <AppSidebar />
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/setup-profile" element={<SetupProfile />} />
        </Routes>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
