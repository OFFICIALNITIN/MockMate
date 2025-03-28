import {
  checkStatus,
  finishAssessment,
  startAssessment,
} from "@/features/skillsAssessment/skillsAPI";
import {
  nextQuestion,
  prevQuestion,
  setAssessmentScore,
  setAssessmentStartTime,
  setSavedAnswers,
  startAssessmentRequest,
  startAssessmentSuccess,
  stateAssessmentFailure,
  submitAnswer,
} from "@/features/skillsAssessment/skillSlice";
import { RootState } from "@/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Label } from "../ui/label";
import { useToast } from "@/hooks/use-toast";

const UserSkillAssessment = () => {
  const { userId, skill, verified } = useParams();
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTimeWarning, setShowTimeWarning] = useState(false);

  const { assessment, startTime } = useSelector(
    (state: RootState) => state.skills
  );
  const currentQuestion = assessment.questions[assessment.currentQuestionIndex];
  const currentQuestionIndex = assessment.currentQuestionIndex;
  const userAnswer = assessment.userAnswer;

  console.log(userAnswer);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  console.log(userId, skill);

  useEffect(() => {
    if (startTime) {
      const calculateRemainingTime = () => {
        const now = Date.now();
        const elapsed = now - startTime!;
        return Math.max(0, 600000 - elapsed);
      };

      setTimeLeft(calculateRemainingTime());

      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 1000;
          if (newTime <= 300000) {
            setShowTimeWarning(true);
          }
          if (newTime <= 0) {
            clearInterval(timer);
            setIsTimeUp(true);
            return 0;
          }
          return newTime;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [startTime]);

  useEffect(() => {
    if (isTimeUp) {
      handleFinishAssessment();
      if (verified) {
        navigate("/dashboard");
      } else {
        navigate("/dashboard/skillsAssessment");
      }
    }
  }, [isTimeUp, verified]);

  useEffect(() => {
    if (skill && userId) {
      const start = async () => {
        dispatch(startAssessmentRequest());
        try {
          const res = await startAssessment(skill, userId);
          console.log("Assessment started:", res);
          const formatedQuestions = res.questions.map((q: any) => ({
            difficulty: q.difficulty,
            questionText: q.questionText,
            options: q.options,
            userAnswer: [],
          }));
          const startTime = res.startTime;
          dispatch(
            startAssessmentSuccess({
              skillName: skill,
              questions: formatedQuestions,
              startTime: startTime,
            })
          );
        } catch (error: any) {
          dispatch(stateAssessmentFailure(error));
          console.error(
            "Failed to start assessment:",
            error.response?.data || error.message
          );
        }
      };
      start();
    } else {
      console.error("Skill or User ID not found");
    }
  }, [skill, userId, dispatch]);

  useEffect(() => {
    const checkExistingAssessment = async () => {
      try {
        const response = await checkStatus(skill!);
        if (response.active) {
          dispatch(setAssessmentStartTime(response.startTime));
        }
      } catch (error) {
        console.error("Error checking assessment status:", error);
      }
    };

    if (skill) checkExistingAssessment();
  }, [skill, dispatch]);

  const formatTime = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleOptionSelect = (selectedOption: string) => {
    if (assessment.currentQuestionIndex < assessment.questions.length) {
      dispatch(
        submitAnswer({
          questionIndex: assessment.currentQuestionIndex,
          answer: selectedOption,
        })
      );
    }
  };

  const isOptionSelected = (option: string) => {
    const currentAnswer = userAnswer.find(
      (item) => item.questionIndex === currentQuestionIndex
    );
    return currentAnswer?.answer === option;
  };

  const handleNext = () => {
    if (assessment.currentQuestionIndex < assessment.questions.length - 1) {
      dispatch(nextQuestion());
    }
  };

  const handlePrev = () => {
    if (assessment.currentQuestionIndex > 0) {
      dispatch(prevQuestion());
    }
  };

  const handleFinishAssessment = async () => {
    if (!userId || !userAnswer) return;

    try {
      setIsSubmitting(true);
      const answers = assessment.questions.map(
        (q, index) =>
          userAnswer.find((ua) => ua.questionIndex === index)?.answer || null
      );

      const filteredAnswers = answers.filter(
        (answer): answer is string => answer !== null
      );

      const res = await finishAssessment(filteredAnswers, userId);

      if (res.error === "Assessment time expired") {
        toast({
          variant: "destructive",
          description: "Time expired! Assessment submitted automatically.",
        });
      } else {
        if (verified) {
          navigate("/dashboard");
        } else {
          navigate("/dashboard/skillsAssessment");
        }
        toast({
          description: res.message,
          className: "bg-green-600 text-white font-semibold",
        });
      }
      console.log(res);
      const score = res?.data.score;
      dispatch(setAssessmentScore(score));
    } catch (error: any) {
      console.error(
        "Failed to start assessment:",
        error.response?.data || error.message
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (assessment.userAnswer.length > 0) {
      localStorage.setItem(
        `assessment-${skill}-${userId}`,
        JSON.stringify(assessment.userAnswer)
      );
    }
  }, [assessment.userAnswer, skill, userId]);

  useEffect(() => {
    const savedAnswer = localStorage.getItem(`assessment-${skill}-${userId}`);
    if (savedAnswer) {
      dispatch(setSavedAnswers(JSON.parse(savedAnswer)));
    }
  }, [skill, userId, dispatch]);

  if (!currentQuestion) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-100">
        <l-bouncy size="45" speed="1.75" color="blue"></l-bouncy>
      </div>
    );
  }
  return (
    <div className="w-full flex flex-col items-center justify-center bg-gray-100">
      <div className="max-w-2xl w-full bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-xl font-bold text-center text-blue-600 mb-4">
          {skill} Assessment
        </h1>
        <div className="flex justify-end text-gray-500 mb-4">
          <span className={showTimeWarning ? "text-red-500 animate-pulse" : ""}>
            {formatTime(timeLeft)}
          </span>
        </div>

        <h2 className="text-lg font-semibold mb-2">
          Multiple Choice Question - {skill}
        </h2>
        <p className="text-gray-700 font-medium mb-4">
          Question {assessment.currentQuestionIndex + 1} of{" "}
          {assessment.questions.length}
        </p>
        <p className="text-gray-800 text-base mb-6">
          {currentQuestion.questionText}
        </p>

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleOptionSelect(option)}
              className={`p-3 border rounded-lg cursor-pointer transition ${
                isOptionSelected(option)
                  ? "bg-blue-100 border-blue-500"
                  : "hover:bg-gray-100"
              }`}
            >
              <Label className=" flex items-center cursor-pointer">
                <input
                  type="raodio"
                  name="answer"
                  value={option}
                  checked={isOptionSelected(option)}
                  readOnly
                  className="focus-visible:ring-transparent focus-visible:outline-none focus-visible:border-none w-full bg-transparent mr-3 cursor-pointer"
                />
              </Label>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between">
          {currentQuestionIndex > 0 && (
            <button
              onClick={handlePrev}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
            >
              Previous
            </button>
          )}
          <button
            onClick={
              assessment.currentQuestionIndex ===
              assessment.questions.length - 1
                ? handleFinishAssessment // Call handleFinishAssessment on the last question
                : handleNext // Otherwise, go to the next question
            }
            className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
            disabled={isSubmitting}
          >
            {assessment.currentQuestionIndex === assessment.questions.length - 1
              ? "Finish Assessment"
              : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSkillAssessment;
