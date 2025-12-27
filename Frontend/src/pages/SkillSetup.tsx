import StepProgress from "@/components/stepProgress/StepProgress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  addSelectedSkill,
  removeSelectedSkill,
} from "@/features/role/roleSlice";
import { nextStep, previousStep } from "@/features/skillsAssessment/skillSlice";
import { updateUserSkills } from "@/features/user/userSlice";
import { RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { updateUser } from "@/features/user/userAPI";
import { toast } from "@/hooks/use-toast";

const SkillSetup = () => {
  const { currentStep } = useSelector((state: RootState) => state.skills);
  const { recommendedSkills, selectedSkills, loading, selectedRoleId } = useSelector(
    (state: RootState) => state.roles
  );
  
  const { userId, name, email, college, year, branch, roleId } = useSelector(
    (state: RootState) => state.users
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const toggleSkill = (skillName: string) => {
    if (selectedSkills.includes(skillName)) {
      dispatch(removeSelectedSkill(skillName));
    } else {
      dispatch(addSelectedSkill(skillName));
    }
  };

  // const skillIcons: { [key: string]: string } = {
  //   JavaScript: "/skillsIcons/js.png",
  //   "Node.js": "/skillsIcons/nodejs.png",
  //   MongoDB: "/skillsIcons/mongodb.png",
  //   "Data Structures": "/skillsIcons/neural.png",
  //   Algorithms: "/skillsIcons/hierarchical.png",
  //   Python: "/skillsIcons/python.png",
  //   MachineLearning: "/skillsIcons/machine-learning.png",
  //   DataAnalysis: "/skillsIcons/analysis.png",
  //   Statistics: "/skillsIcons/Statistics.png",
  //   Docker: "/skillsIcons/social.png",
  //   Kubernetes: "/skillsIcons/kubernetes.png",
  //   AWS: "/skillsIcons/AWS.png",
  //   "CI/CD": "/skillsIcons/js.png",
  //   Linux: "/skillsIcons/js.png",
  // };

  const handleOnClickBack = () => {
    dispatch(previousStep());
    navigate("/dashboard/setup-profile");
  };

  const handleOnClickNext = async () => {
    const effectiveRoleId = roleId || selectedRoleId;
    
    if (userId && effectiveRoleId) {
      try {
         await updateUser(
          userId,
          college || "",
          year || "",
          branch || "",
          name || "",
          email || "",
          selectedSkills,
          effectiveRoleId
        );
      } catch (error) {
        console.error("Failed to save skills:", error);
        toast({
          variant: "destructive",
          description: "Failed to save selected skills, but proceeding...",
        });
      }
    }
    
    dispatch(nextStep());
    dispatch(updateUserSkills(selectedSkills));
    navigate("/dashboard/skillsAssessment");
  };

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
      {loading ? (
        <div className="flex items-center justify-center h-screen">
          <l-bouncy size="60" speed="1.5" color="blue"></l-bouncy>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-semibold mb-6">Skills Setup</h1>
          <div className="max-w-4xl flex flex-row items-center justify-center mx-3 py-2 ">
            <StepProgress currentStep={currentStep} />
          </div>
          <div className="w-full flex flex-row  text-center justify-center mt-4 mb-4">
            <p className="max-w-2xl text-lg text-gray-600">
              Based on your selected role, we recommend the following skills.
              Please select the skills you want to focus on.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {recommendedSkills.map((skill: string) => (
              <Card
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`flex flex-col items-center justify-center hover:drop-shadow-lg cursor-pointer ${
                  selectedSkills.includes(skill)
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-gray-800 border-gray-300"
                }`}
              >
                <CardContent
                  className={`flex flex-row items-center justify-center mt-5 `}
                >
                  {/* <img
                    src={skillIcons[skill]}
                    alt={`${skill} icon`}
                    className="w-12 h-12 mb-2"
                  /> */}
                  {/* <span className="">
                <Check className="text-black" />
                </span> */}
                </CardContent>
                <CardFooter className="mt-2">
                  <p className="font-semibold">{skill}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-10 flex flex-row justify-between">
            <Button
              onClick={handleOnClickBack}
              className="w-[100px] rounded-2xl bg-blue-500 hover:bg-white hover:text-blue-500"
            >
              Back
            </Button>
            <Button
              onClick={handleOnClickNext}
              className="w-[100px] rounded-2xl bg-blue-500 hover:bg-white hover:text-blue-500"
            >
              Next
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default SkillSetup;
