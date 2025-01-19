import { RootState } from "@/store";
import { Clock, Map, Play, User } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const MainContent = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Welcome back, {user?.username}!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            {
              name: "Start AI Interview",
              icon: Play,
            },
            {
              name: "View Roadmap Progress",
              icon: Map,
            },
            {
              name: "Manage Profile & Skills",
              icon: User,
              link: "/dashboard/setup-profile",
            },
          ].map((card) => (
            <div
              key={card.name}
              className="bg-gradient-to-r from-[#2C85FE] to-[#67AAFD] text-white p-6 rounded-lg 
              shadow-sm hover:shadow-lg transition-shadow duration-200"
            >
              <Link to={card.link ? card.link : "dashboard/"}>
                <card.icon className="h-8 w-8 mb-3" />
                <h3 className="font-semibold">{card.name}</h3>
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Roadmap Progress</h2>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full"
              style={{ width: "45%" }}
            ></div>
          </div>
          <p className="text-right font-medium mt-2 text-sm text-gray-600">
            45% Complete
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Upcoming Interviews</h2>
            <ul className="space-y-3">
              {[
                { name: "AI Mock Interview", date: "Today, 3:00 PM" },
                { name: "Peer Interview: React", date: "Tomorrow, 2:00 PM" },
                { name: "Friend Mock: System Design", date: "Jul 15, 4:00 PM" },
              ].map((interview, index) => (
                <li key={index} className="flex items-center">
                  <Clock className="h-5 w-5 mr-3 text-gray-400" />
                  <div>
                    <p className="font-medium">{interview.name}</p>
                    <p className="text-sm text-gray-600">{interview.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
