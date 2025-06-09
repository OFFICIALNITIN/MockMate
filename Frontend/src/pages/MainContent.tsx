import { RootState, useAppDispatch } from "@/store";
import { Clock, Edit, Map, Play, Plus, User } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@radix-ui/react-progress";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { useEffect, useState } from "react";
import { getUserSkills } from "@/features/user/userAPI";
import { updateUserSkills } from "@/features/user/userSlice";
import { Badge } from "@/components/ui/badge";

const MainContent = () => {
  const [userSkills, setUserSkills] = useState([]);
  const { user } = useSelector((state: RootState) => state.auth);
  const {
    name,
    userId,
    username,
    email,
    college,
    year,
    branch,
    profileImage,
    skills,
  } = useSelector((state: RootState) => state.users);

  console.log(userSkills, skills, user?.userId);

  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetch = async () => {
      console.log("->", userId);
      const currentUserId = userId || user?.userId;
      if (!currentUserId) return;
      try {
        const res = await getUserSkills(currentUserId);
        console.log("->", res.skills);
        setUserSkills(res.skills);
        dispatch(updateUserSkills(res.skills));
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    };

    fetch();
  }, [userId, user?.userId, dispatch]);

  const userData = {
    username: "devnitin",
    email: "devnitin@example.com",
    name: "Nitin Dev",
    gender: "Male",
    college: "University of Technology",
    year: "3rd Year",
    branch: "Computer Science",
    role: { _id: "1", name: "Student" },
    profileImage: "",
    skills: [
      {
        skill: { _id: "1", name: "JavaScript", category: "Programming" },
        level: "Advanced",
        progress: 85,
        score: 750,
      },
      {
        skill: { _id: "2", name: "React", category: "Frontend" },
        level: "Intermediate",
        progress: 65,
        score: 520,
      },
      {
        skill: { _id: "3", name: "Node.js", category: "Backend" },
        level: "Intermediate",
        progress: 60,
        score: 480,
      },
      {
        skill: { _id: "4", name: "MongoDB", category: "Database" },
        level: "Beginner",
        progress: 40,
        score: 320,
      },
    ],
    skillCount: 4,
    isProfileSetup: true,
    createdAt: "2023-09-15T10:30:00.000Z",
    updatedAt: "2024-04-10T14:45:00.000Z",
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const getLevelBadgeColor = (level) => {
    switch (level) {
      case "Beginner":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900 dark:text-blue-300";
      case "Intermediate":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900 dark:text-amber-300";
      case "Advanced":
        return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  console.log(userSkills);

  return (
    <main className="flex-1 flex flex-col min-h-screen overflow-auto p-8 bg-gray-100">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold mb-1">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Continue your interview preparation journey
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                name: "Start AI Interview",
                icon: Play,
                link: "ai-setup",
                color: "bg-gradient-to-r from-[#2C85FE] to-[#67AAFD]",
              },
              {
                name: "View Roadmap Progress",
                icon: Map,
                link: "roadmap",
                color: "bg-gradient-to-r from-[#2C85FE] to-[#67AAFD]",
              },
              {
                name: "Manage Profile & Skills",
                icon: User,
                link: "manageProfile",
                color: "bg-gradient-to-r from-[#2C85FE] to-[#67AAFD]",
              },
            ].map((card, index) => (
              <motion.div
                key={card.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)",
                }}
                className={`${card.color} text-white rounded-lg p-6 flex items-center justify-center cursor-pointer transition-all`}
              >
                <Link to={card.link}>
                  <card.icon className="h-8 w-8 mb-3 mx-auto" />
                  <h3 className="font-semibold text-center">{card.name}</h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm p-6 mb-6"
        >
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
        </motion.div> */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">My Profile</h2>

          {/* Profile Overview */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-900">
                    <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                      <Avatar className=" ">
                        <AvatarImage
                          src={profileImage}
                          alt="Profile"
                          className=" "
                        />
                        <AvatarFallback className="">
                          {getInitials(name || "NA")}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  {/* <Button variant="outline" size="sm" className="mt-4">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button> */}
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold">{name}</h3>
                    <p className="text-muted-foreground">@{username}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Email
                      </p>
                      <p>{email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        College
                      </p>
                      <p>{college}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Branch
                      </p>
                      <p>{branch}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Year
                      </p>
                      <p>{year}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">My Skills</h2>
              {/* <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Skill
            </Button> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userSkills?.map((skillItem) => (
                <Card key={skillItem.skillId} className="overflow-hidden">
                  <div
                    className={`h-1 ${
                      skillItem.level === "Beginner"
                        ? "bg-blue-500"
                        : skillItem.level === "Intermediate"
                        ? "bg-amber-500"
                        : "bg-green-500"
                    }`}
                  />
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold">{skillItem.skillName}</h4>
                      <Badge className={getLevelBadgeColor(skillItem.level)}>
                        {skillItem.level}
                      </Badge>
                    </div>

                    <div className="space-y-4">
                      <div>
                        {/* <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm font-medium">{skillItem.progress}%</span>
                      </div> */}
                        {/* <Progress value={skillItem.progress} className="h-2" /> */}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Skill Score
                        </span>
                        <span className="font-medium">
                          {skillItem.score} points
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
