import StepProgress from "@/components/stepProgress/StepProgress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { setRole, setSkills } from "@/features/skillsAssessment/skillSlice";
import { getUserSkills } from "@/features/user/userAPI";
import { RootState } from "@/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SkillAssessmentPage = () => {
  const { selectedSkills, selectedRoleId } = useSelector(
    (state: RootState) => state.roles
  );
  console.log(selectedRoleId);
  const { userId } = useSelector((state: RootState) => state.auth.user);
  const { skills } = useSelector((state: RootState) => state.users);
  const [userSkills, setUserSkills] = useState([]);
  console.log(userSkills);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnStartAssessment = (skill: string) => {
    console.log(skill);
    if (selectedSkills) {
      const verified = true;
      dispatch(setSkills(selectedSkills));
      navigate(`/dashboard/assessment/${userId}/${skill}/${verified}`);
    } else {
      console.error("Role and Skills not found!");
    }
  };

  const handleOnFinishAssessment = () => {
    navigate("/dashboard");
  };

  useEffect(() => {
    async function fetchUserSkills() {
      if (!userId) return;
      const response = await getUserSkills(userId);
      console.log(response);
      setUserSkills(response.skills);
    }

    fetchUserSkills();
  }, [userId]);

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
      <h1 className="text-3xl font-semibold mb-6">Skills Assessment</h1>
      <div className="w-full flex flex-row  text-center justify-center mt-4 mb-4">
        <p className="max-w-2xl text-lg text-gray-600">
          Let's evaluate your proficiency in the selected skills
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {userSkills.map((skill) => (
          <Card key={skill.skillId}>
            <CardContent className="flex flex-col items-center justify-between p-2">
              <CardHeader className="text-blue-500 font-semibold text-xl">
                {skill.skillName}
              </CardHeader>
              <CardDescription>Score : {skill.score}</CardDescription>
              <CardFooter className="flex flex-row w-full mt-5">
                <Button
                  onClick={() => handleOnStartAssessment(skill.skillName)}
                  className="w-full  bg-blue-500 rounded-2xl border-2 border-transparent
                  hover:border-blue-500 hover:bg-white hover:text-blue-500"
                >
                  Start assessment
                </Button>
              </CardFooter>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="absolute bottom-3 right-2">
        <Button
          onClick={handleOnFinishAssessment}
          className="w-[200px] rounded-2xl bg-blue-500 hover:bg-white hover:text-blue-500"
        >
          Finish assessment
        </Button>
      </div>
    </div>
  );
};

export default SkillAssessmentPage;
