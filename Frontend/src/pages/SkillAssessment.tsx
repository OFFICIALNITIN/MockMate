import StepProgress from "@/components/stepProgress/StepProgress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  nextStep,
  previousStep,
  setRole,
  setSkills,
} from "@/features/skillsAssessment/skillSlice";
import { RootState } from "@/store";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const SkillAssessment = () => {
  const { currentStep } = useSelector((state: RootState) => state.skills);
  const { selectedSkills, selectedRoleId } = useSelector(
    (state: RootState) => state.roles
  );
  const { userId } = useSelector((state: RootState) => state.auth.user);
  console.log(userId);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnStartAssessment = (skill: string) => {
    if (selectedRoleId && selectedSkills) {
      const verified = false;
      dispatch(setRole(selectedRoleId));
      dispatch(setSkills(selectedSkills));
      navigate(`/dashboard/assessment/${userId}/${skill}/${verified}`);
    } else {
      console.error("Role and Skills not found!");
    }
  };

  const handleOnClickBack = () => {
    dispatch(previousStep());
    navigate("/dashboard/setup-skills");
  };

  const handleOnFinishAssessment = () => {
    dispatch(nextStep());
    navigate("/dashboard");
  };

  return (
    <div className="w-full mx-auto p-8 bg-blue-50 rounded-md shadow-md">
      <h1 className="text-3xl font-semibold mb-6">Skills Assessment</h1>
      <div className="max-w-4xl flex flex-row items-center justify-center mx-3 py-2 ">
        <StepProgress currentStep={currentStep} />
      </div>
      <div className="w-full flex flex-row  text-center justify-center mt-4 mb-4">
        <p className="max-w-2xl text-lg text-gray-600">
          Let's evaluate your proficiency in the selected skills
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {selectedSkills.map((skill) => (
          <Card key={skill}>
            <CardContent className="flex flex-col items-center justify-between p-2">
              <CardHeader className="text-blue-500 font-semibold text-xl">
                {skill}
              </CardHeader>
              <CardFooter className="flex flex-row w-full mt-5">
                <Button
                  onClick={() => handleOnStartAssessment(skill)}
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
      <div className="absolute bottom-3">
        <Button
          onClick={handleOnClickBack}
          className="w-[100px] rounded-2xl bg-blue-500 hover:bg-white hover:text-blue-500"
        >
          Back
        </Button>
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

export default SkillAssessment;
