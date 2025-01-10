// import { useDispatch, useSelector } from "react-redux";

// import { decrement, increment } from "./features/counter/counterSlice";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/login-page/LoginPage";
import Navbar from "./components/navbar/Navbar";
import LandingPage from "./pages/LandingPage";
import { useRef } from "react";
import SignUp from "./components/signup-page/SignUp";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import { Toaster } from "@/components/ui/toaster";

function App() {
  // const count = useSelector(
  //   (state: { counter: { value: number } }) => state.counter.value
  // );

  // const dispatch = useDispatch();

  const homeRef = useRef(null);
  const prepRef = useRef(null);

  return (
    <Router>
      <Navbar homeRef={homeRef} prepRef={prepRef} />
      <main className="h-screen w-full">
        <Routes>
          <Route
            path="/"
            element={<LandingPage homeRef={homeRef} prepRef={prepRef} />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
      <Toaster />
    </Router>
  );
}

export default App;
