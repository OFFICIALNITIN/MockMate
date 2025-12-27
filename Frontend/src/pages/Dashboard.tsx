import AppSidebar from "@/components/sidebar/AppSidebar";
import MainContent from "./MainContent";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Route, Routes, useLocation } from "react-router-dom";
import SetupProfile from "./SetupProfile";
import SkillSetup from "./SkillSetup";
import SkillAssessment from "./SkillAssessment";
import UserSkillAssessment from "@/components/SkillAssessmentPage/UserSkillAssessment";
import DashboardPrivateRoute from "@/components/DashboardPrivateRoute";
import ManageProfile from "./ManageProfile";
import SkillAssessmentPage from "./SkillAssessmentPage";
import RoadmapPage from "./RoadmapPage";
import AISetup from "./aiInterview/AISetup";
import AIinterview from "./aiInterview/AIinterview";

import SetupFriendInterview from "./friendInterviewSession/SetupFriendInterview";
import WaitingRoom from "./friendInterviewSession/WaitingRoom";
import Interview from "./friendInterviewSession/Interview";
import FeedBackUI from "./aiInterview/FeedBackUI";
import PeerSetup from "./peerInterview/PeerSetup";
import SelectRole from "./peerInterview/SelectRole";

const Dashboard = () => {
  const location = useLocation();

  const isAIInterviewPage = location.pathname === `/dashboard/ai-interview`;

  return (
    <div className="flex h-screen overflow-auto bg-gray-100">
      <SidebarProvider>
        {!isAIInterviewPage && <AppSidebar />}
        <Routes>
          <Route
            path="/"
            element={
              <DashboardPrivateRoute>
                <MainContent />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="manageProfile"
            element={
              <DashboardPrivateRoute>
                <ManageProfile />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="skillAssessmentPage"
            element={
              <DashboardPrivateRoute>
                <SkillAssessmentPage />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="roadmap"
            element={
              <DashboardPrivateRoute>
                <RoadmapPage />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="ai-setup"
            element={
              <DashboardPrivateRoute>
                <AISetup />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="ai-interview"
            element={
              <DashboardPrivateRoute>
                <AIinterview />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="feedback"
            element={
              <DashboardPrivateRoute>
                <FeedBackUI />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="setup-friendInterview"
            element={
              <DashboardPrivateRoute>
                <SetupFriendInterview />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="waiting-room"
            element={
              <DashboardPrivateRoute>
                <WaitingRoom />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="interview"
            element={
              <DashboardPrivateRoute>
                <Interview />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="peer-setup"
            element={
              <DashboardPrivateRoute>
                <SelectRole />
              </DashboardPrivateRoute>
            }
          />
          <Route
            path="peer-matching"
            element={
              <DashboardPrivateRoute>
                <PeerSetup />
              </DashboardPrivateRoute>
            }
          />
          <Route path="setup-profile" element={<SetupProfile />} />
          <Route path="setup-skills" element={<SkillSetup />} />
          <Route path="skillsAssessment" element={<SkillAssessment />} />
          <Route
            path="assessment/:userId/:skill/:verified"
            element={<UserSkillAssessment />}
          />
        </Routes>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
