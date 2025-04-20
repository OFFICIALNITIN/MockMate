import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, AlertCircle, LightbulbIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store";
import { useNavigate } from "react-router-dom";
import { resetInterview } from "@/features/interview/interviewAI";
import Loading from "@/components/loading/Loading";

const FeedBackUI = () => {
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(
    null
  );

  const { evaluations, isLoading } = useSelector(
    (state: RootState) => state.aiInterview
  );
  console.log(evaluations);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  console.log(evaluations);

  const toggleQuestion = (index: number) => {
    setOpenQuestionIndex(openQuestionIndex === index ? null : index);
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { variant: "success", text: "Excellent" };
    if (score >= 75) return { variant: "success", text: "Good" };
    if (score >= 60) return { variant: "warning", text: "Average" };
    return { variant: "destructive", text: "Needs Improvement" };
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-green-500";
    if (score >= 60) return "text-amber-500";
    return "text-red-500";
  };

  const exitFeedback = () => {
    dispatch(resetInterview());
    navigate("/dashboard");
  };
  return (
    <main className="container mx-auto py-8 px-4 max-w-4xl">
      {isLoading ? (
        <Loading />
      ) : (
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {evaluations?.evaluation?.skill}
              </h1>
              <p className="text-muted-foreground">
                {evaluations?.evaluation?.interviewType} Feedback
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center gap-2">
                <span
                  className={`text-3xl font-bold ${getScoreColor(
                    evaluations?.evaluation?.overallScore
                  )}`}
                >
                  {evaluations?.evaluation?.overallScore}%
                </span>
                <Badge
                  variant={
                    getScoreBadge(evaluations?.evaluation?.overallScore)
                      .variant as "success" | "warning" | "destructive"
                  }
                >
                  {getScoreBadge(evaluations?.evaluation?.overallScore).text}
                </Badge>
              </div>
            </div>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Overall Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{evaluations?.evaluation?.feedback}</p>
            </CardContent>
          </Card>

          <h2 className="text-2xl font-bold mb-4">Question Analysis</h2>
          <div className="space-y-4">
            {evaluations?.evaluation?.perQuestionEvaluation.map(
              (question, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between">
                      <CardTitle className="text-lg">
                        {question.question}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-bold ${getScoreColor(
                            question.score
                          )}`}
                        >
                          {question.score}%
                        </span>
                        <Badge
                          variant={
                            getScoreBadge(question.score).variant as
                              | "success"
                              | "warning"
                              | "destructive"
                          }
                        >
                          {question.accuracy}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <div className="mb-4">
                      <h3 className="text-sm font-medium mb-2">Your Answer:</h3>
                      <div className="bg-muted p-3 rounded-md text-sm">
                        {question.userAnswer}
                      </div>
                    </div>

                    <Collapsible
                      open={openQuestionIndex === index}
                      onOpenChange={() => toggleQuestion(index)}
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex items-center p-0 h-auto"
                        >
                          <span className="text-sm font-medium">
                            View Details
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 ml-1 transition-transform ${
                              openQuestionIndex === index
                                ? "transform rotate-180"
                                : ""
                            }`}
                          />
                        </Button>
                      </CollapsibleTrigger>

                      <CollapsibleContent className="mt-4 space-y-4">
                        <div>
                          <h3 className="text-sm font-medium mb-2">
                            Correct Answer:
                          </h3>
                          <div className="bg-green-50 p-3 rounded-md text-sm border border-green-200">
                            {question.correctAnswer}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-medium mb-2">
                            Improvement Tips:
                          </h3>
                          <ul className="space-y-1">
                            {question.improvementTips.map((tip, tipIndex) => (
                              <li
                                key={tipIndex}
                                className="flex items-start text-sm"
                              >
                                <LightbulbIcon className="h-4 w-4 mr-2 text-amber-500 flex-shrink-0 mt-0.5" />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </CardContent>
                </Card>
              )
            )}
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-4">Final Suggestions</h2>
          <Card>
            <CardHeader>
              <CardTitle>Areas for Improvement</CardTitle>
              <CardDescription>
                Focus on these areas to improve your performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {evaluations?.evaluation?.finalSuggestions.map(
                  (suggestion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <AlertCircle className="h-5 w-5 mr-3 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{suggestion}</span>
                    </li>
                  )
                )}
              </ul>
            </CardContent>
          </Card>

          <div className="mt-8 flex justify-end gap-4">
            <Button onClick={exitFeedback}>Back to dashboard</Button>
          </div>
        </div>
      )}
    </main>
  );
};

export default FeedBackUI;
