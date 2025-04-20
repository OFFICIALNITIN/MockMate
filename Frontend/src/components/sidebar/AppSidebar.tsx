import {
  BarChart2,
  ChevronDown,
  Clipboard,
  Home,
  LogOut,
  Map,
  User,
  Video,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/features/auth/authSlice";
import { RootState } from "@/store";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type OpenMenus = {
  [key: string]: boolean; // Allow any string as a key with boolean values
};

const AppSidebar = () => {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [openMenus, setOpenMenus] = useState<OpenMenus>({});
  const { user } = useSelector((state: RootState) => state.auth);
  const { roleName, profileImage } = useSelector(
    (state: RootState) => state.users
  );
  console.log("Appsidebar", roleName);

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    window.location.reload();
  };

  const toggleMenu = (menu: string) => {
    setOpenMenus((prev: OpenMenus) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const closeAllMenu = () => {
    setOpenMenus({});
  };
  return (
    <Sidebar className="">
      <SidebarContent className="w-64 h-screen bg-gradient-to-b  from-[#2C85FE] to-[#0D72FF]  text-white">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="]  text-white p-4 flex flex-col"
        >
          <div className="flex flex-col items-center py-8">
            <Avatar className="h-16 w-16">
              <AvatarImage
                src={profileImage || "https://github.com/shadcn.png"}
                alt="User Avatar"
              />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <h2 className="mt-3 text-lg font-semibold">{user?.username}</h2>
            <p className="text-sm text-blue-200">{roleName}</p>
          </div>

          <SidebarMenu>
            {[
              { name: "Dashboard", icon: Home, link: "/dashboard/" },
              {
                name: "Roadmap Progress",
                icon: Map,
                link: "/dashboard/roadmap",
              },
              {
                name: "Mock Interviews",
                icon: Video,
                submenu: [
                  { name: "AI-Based", link: "/dashboard/ai-setup" },
                  { name: "Peer-to-Peer", link: "/dashboard/peer-setup" },
                  {
                    name: "With Friends",
                    link: "/dashboard/setup-friendInterview",
                  },
                ],
                menuKey: "mockInterview",
              },
              { name: "Feedback & Analytics", icon: BarChart2 },
              {
                name: "Manage profile",
                icon: User,
                link: "/dashboard/manageProfile",
              },
              {
                name: "Skill assessment",
                icon: Clipboard,
                link: "/dashboard/skillAssessmentPage",
              },
              { name: "Logout", icon: LogOut, action: handleLogout },
            ].map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveNav(item.name)}
                className={cn(
                  "flex items-center w-full px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  activeNav === item.name
                    ? "bg-blue-600"
                    : "hover:bg-blue-600/70"
                )}
              >
                <SidebarMenuItem key={item.name}>
                  {item.link ? (
                    <Link
                      to={item.link}
                      onClick={() => closeAllMenu()}
                      className="flex items-center w-full p-3 rounded transition-colors duration-200"
                    >
                      <item.icon className="mr-3 h-5 w-5" />
                      <span className="font-semibold">{item.name}</span>
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        if (item.name === "Logout" && item.action) {
                          item.action();
                        } else if (item.submenu) {
                          toggleMenu(item.menuKey);
                        }
                      }}
                      className="flex items-center w-full p-3 rounded  transition-colors duration-200"
                    >
                      <item.icon className="mr-3 h-5 w-5" />
                      <span className="font-semibold">{item.name}</span>
                      {item.submenu && (
                        <ChevronDown
                          className={`ml-auto h-4 w-4 transform  transition-transform ${
                            openMenus[item.menuKey] ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>
                  )}
                  {item.submenu && openMenus[item.menuKey] && (
                    <ul className="ml-6 mt-2 space-y-1">
                      {item.submenu.map((subItem) => (
                        <li key={subItem.name}>
                          <a
                            href={subItem.link}
                            onClick={() => {
                              closeAllMenu();
                            }}
                            className="block font-semibold p-2 text-sm rounded hover:bg-blue-400 transition-colors duration-200"
                          >
                            {subItem.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </SidebarMenuItem>
              </motion.button>
            ))}
          </SidebarMenu>
        </motion.div>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
