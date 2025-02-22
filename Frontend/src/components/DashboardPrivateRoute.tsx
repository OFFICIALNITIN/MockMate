import { RootState } from "@/store";
import { ReactNode, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: ReactNode;
}

const DashboardPrivateRoute = ({ children }: PrivateRouteProps) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const { isProfileSetup } = useSelector((state: RootState) => state.users);
  console.log(isProfileSetup);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return <div>Loading...</div>;
  }

  if (user && isProfileSetup === false) {
    return <Navigate to="/dashboard/setup-profile" />;
  }

  return children;
};

export default DashboardPrivateRoute;
