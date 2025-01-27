import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./components/login-page/LoginPage";
import LandingPage from "./pages/LandingPage";
import { useRef } from "react";
import SignUp from "./components/signup-page/SignUp";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import { Toaster } from "@/components/ui/toaster";
import { bouncy } from "ldrs";
import { useSelector } from "react-redux";
import { RootState } from "./store";

bouncy.register();

function App() {
  const homeRef = useRef(null);
  const prepRef = useRef(null);

  return (
    <Router>
      <main className="h-screen w-full">
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={<LandingPage homeRef={homeRef} prepRef={prepRef} />}
          />

          {/* Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Sign Up */}
          <Route path="/sign-up" element={<SignUp />} />

          {/* Protected Dashboard Routes */}
          <Route
            path="/dashboard/*"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Fallback for unmatched routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Toaster />
    </Router>
  );
}

export default App;
