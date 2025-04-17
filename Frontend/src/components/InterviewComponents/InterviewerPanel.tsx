import React, { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  Check,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Clock,
  Eye,
  EyeOff,
  Mic,
  MicOff,
  Save,
  ThumbsDown,
  ThumbsUp,
  Video,
  VideoOff,
  XCircle,
} from "lucide-react";
import VideoCall from "./VideoCall";

interface Props {
  sessionId: string;
  role: string;
}

const InterviewerPanel = ({ sessionId, role }: Props) => {
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [showAnswers, setShowAnswers] = useState(true);
  const [notes, setNotes] = useState("");
  const [evaluationPoints, setEvaluationPoints] = useState({
    technicalAccuracy: false,
    communicationClarity: false,
    problemSolving: false,
    depthOfKnowledge: false,
  });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const mockQuestions = [
    {
      id: 1,
      question:
        "What is React and how does it differ from other JavaScript frameworks?",
      answer:
        "React is a JavaScript library for building user interfaces, particularly single-page applications. Unlike full frameworks like Angular, React focuses only on the view layer. It uses a virtual DOM for efficient rendering and follows a component-based architecture. React uses JSX, a syntax extension that allows mixing HTML with JavaScript.",
      difficulty: "Easy",
      category: "React Fundamentals",
      keyPoints: [
        "JavaScript library for UI",
        "Component-based architecture",
        "Virtual DOM",
        "JSX syntax",
        "Unidirectional data flow",
      ],
      followUp: "Can you explain the virtual DOM and why it's important?",
    },
    {
      id: 2,
      question: "Explain the difference between state and props in React.",
      answer:
        "Props (short for properties) are passed to components from their parent component. They are immutable and cannot be changed within the component. State is managed within the component and can be updated using setState() or useState() hook. State changes trigger re-renders. Props are used for communication between components, while state is for managing component-specific data that changes over time.",
      difficulty: "Medium",
      category: "React Fundamentals",
      keyPoints: [
        "Props: passed down, immutable",
        "State: internal, mutable",
        "Props for component communication",
        "State for component-specific data",
        "State changes trigger re-renders",
      ],
      followUp: "When would you use state vs. props in a real application?",
    },
    {
      id: 3,
      question: "What are React hooks? Explain useState and useEffect.",
      answer:
        "React hooks are functions that let you use state and other React features in functional components. useState allows functional components to have state. It returns a state value and a function to update it. useEffect performs side effects in functional components, similar to lifecycle methods in class components. It runs after render and can be configured to run on specific state or prop changes.",
      difficulty: "Medium",
      category: "React Hooks",
      keyPoints: [
        "Hooks introduced in React 16.8",
        "useState for state management",
        "useEffect for side effects",
        "Dependency array controls when useEffect runs",
        "Custom hooks for reusable logic",
      ],
      followUp: "Can you explain the dependency array in useEffect?",
    },
    {
      id: 4,
      question:
        "Describe the React component lifecycle and how hooks relate to it.",
      answer:
        "In class components, the lifecycle includes mounting (componentDidMount), updating (componentDidUpdate), and unmounting (componentWillUnmount) phases. With hooks, useEffect combines these functionalities. The main effect runs after render (like componentDidMount and componentDidUpdate). The cleanup function returned by useEffect runs before the component unmounts (like componentWillUnmount) and before the effect runs again.",
      difficulty: "Hard",
      category: "React Advanced",
      keyPoints: [
        "Class lifecycle: mounting, updating, unmounting",
        "useEffect replaces multiple lifecycle methods",
        "Cleanup function for unmounting logic",
        "Multiple useEffects for separation of concerns",
        "Dependencies control when effects run",
      ],
      followUp: "How would you optimize performance in a React application?",
    },
    {
      id: 5,
      question: "What is Redux and when would you use it?",
      answer:
        "Redux is a state management library for JavaScript applications. It maintains application state in a single store and uses pure functions called reducers to update state. It's useful for applications with complex state logic, when state is shared across many components, or when you need predictable state management. Redux follows three principles: single source of truth, state is read-only, and changes are made with pure functions.",
      difficulty: "Hard",
      category: "State Management",
      keyPoints: [
        "Centralized state management",
        "Single store for entire application",
        "Actions describe state changes",
        "Reducers update state based on actions",
        "Useful for complex applications",
      ],
      followUp: "How does Redux compare to React's Context API?",
    },
  ];

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setNotes("");
      setEvaluationPoints({
        technicalAccuracy: false,
        communicationClarity: false,
        problemSolving: false,
        depthOfKnowledge: false,
      });
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setNotes("");
      setEvaluationPoints({
        technicalAccuracy: false,
        communicationClarity: false,
        problemSolving: false,
        depthOfKnowledge: false,
      });
    }
  };

  const currentQuestion = mockQuestions[currentQuestionIndex];
  return (
    <div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="shadow-md lg:col-span-2">
            <CardHeader className="bg-gray-100 border-b">
              <CardTitle className="flex items-center justify-between">
                <span>Interviewer Guide</span>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className={videoEnabled ? "bg-blue-100" : ""}
                    onClick={() => setVideoEnabled(!videoEnabled)}
                  >
                    {videoEnabled ? (
                      <Video className="h-4 w-4" />
                    ) : (
                      <VideoOff className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={audioEnabled ? "bg-blue-100" : ""}
                    onClick={() => setAudioEnabled(!audioEnabled)}
                  >
                    {audioEnabled ? (
                      <Mic className="h-4 w-4" />
                    ) : (
                      <MicOff className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={showAnswers ? "bg-blue-100" : ""}
                    onClick={() => setShowAnswers(!showAnswers)}
                  >
                    {showAnswers ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="current" className="w-full">
                <TabsList className="w-full grid grid-cols-3">
                  <TabsTrigger value="current">Current Question</TabsTrigger>
                  <TabsTrigger value="all">All Questions</TabsTrigger>
                  <TabsTrigger value="script">Interview Script</TabsTrigger>
                </TabsList>
                <TabsContent value="current" className="p-4 space-y-4">
                  <div className="space-y-4">
                    {/* Current Question */}
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">
                          {currentQuestion.category}
                        </Badge>
                        <Badge
                          className={
                            currentQuestion.difficulty === "Easy"
                              ? "bg-green-100 text-green-800"
                              : currentQuestion.difficulty === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {currentQuestion.difficulty}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-medium mb-2">
                        Question to Ask:
                      </h3>
                      <div className="p-3 bg-blue-50 rounded-md border border-blue-100 mb-4">
                        <p className="text-gray-800">
                          {currentQuestion.question}
                        </p>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-medium">
                            Expected Answer:
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAnswers(!showAnswers)}
                            className="flex items-center text-gray-500 hover:text-gray-700"
                          >
                            {showAnswers ? (
                              <>
                                <EyeOff className="h-4 w-4 mr-1" /> Hide Answer
                              </>
                            ) : (
                              <>
                                <Eye className="h-4 w-4 mr-1" /> Show Answer
                              </>
                            )}
                          </Button>
                        </div>
                        {showAnswers ? (
                          <div className="p-3 bg-green-50 rounded-md border border-green-100">
                            <p className="text-gray-800">
                              {currentQuestion.answer}
                            </p>
                          </div>
                        ) : (
                          <div className="p-3 bg-gray-100 rounded-md border border-gray-200 text-center">
                            <p className="text-gray-500">Answer hidden</p>
                          </div>
                        )}
                      </div>

                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="key-points">
                          <AccordionTrigger className="text-base font-medium">
                            Key Points to Listen For
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2">
                              {currentQuestion.keyPoints.map((point, index) => (
                                <li key={index} className="flex items-start">
                                  <Check
                                    id={`point-${index}`}
                                    className="mt-1 mr-2"
                                  />
                                  <Label
                                    htmlFor={`point-${index}`}
                                    className="text-gray-700"
                                  >
                                    {point}
                                  </Label>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="follow-up">
                          <AccordionTrigger className="text-base font-medium">
                            Follow-up Question
                          </AccordionTrigger>
                          <AccordionContent>
                            <p className="text-gray-700">
                              {currentQuestion.followUp}
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        onClick={handlePreviousQuestion}
                        disabled={currentQuestionIndex === 0}
                        className="flex items-center"
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleNextQuestion}
                        disabled={
                          currentQuestionIndex === mockQuestions.length - 1
                        }
                        className="flex items-center"
                      >
                        Next <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="all" className="p-4">
                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {mockQuestions.map((q, index) => (
                      <div
                        key={q.id}
                        className={`p-3 rounded-md cursor-pointer border ${
                          index === currentQuestionIndex
                            ? "bg-blue-50 border-blue-200"
                            : "bg-white border-gray-200 hover:bg-gray-50"
                        }`}
                        onClick={() => setCurrentQuestionIndex(index)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline" className="text-xs">
                            {q.category}
                          </Badge>
                          <Badge
                            className={
                              q.difficulty === "Easy"
                                ? "bg-green-100 text-green-800 text-xs"
                                : q.difficulty === "Medium"
                                ? "bg-yellow-100 text-yellow-800 text-xs"
                                : "bg-red-100 text-red-800 text-xs"
                            }
                          >
                            {q.difficulty}
                          </Badge>
                        </div>
                        <div className="flex items-start">
                          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 mr-2 flex-shrink-0">
                            {index + 1}
                          </span>
                          <p className="text-sm">{q.question}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="script" className="p-4">
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                      <h3 className="font-medium mb-2">Introduction Script</h3>
                      <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm">
                        <p>
                          "Hello and welcome to this technical interview. My
                          name is [Your Name] and I'll be conducting your
                          interview today. We'll be focusing on React
                          development skills.
                        </p>
                        <p className="mt-2">
                          I'll ask you a series of questions about React
                          concepts and development practices. Feel free to think
                          through your answers, and let me know if you need any
                          clarification.
                        </p>
                        <p className="mt-2">
                          This interview will last approximately 30 minutes. Do
                          you have any questions before we begin?"
                        </p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                      <h3 className="font-medium mb-2">Closing Script</h3>
                      <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm">
                        <p>
                          "That concludes our technical interview. Thank you for
                          your time and thoughtful responses. Do you have any
                          questions about the role or our company that I can
                          answer?
                        </p>
                        <p className="mt-2">
                          Our team will review your interview and get back to
                          you within [timeframe] regarding next steps. Thank you
                          again for interviewing with us today."
                        </p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                      <h3 className="font-medium mb-2">
                        If Candidate Is Struggling
                      </h3>
                      <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm">
                        <p>
                          "That's a challenging question. Would it help if I
                          rephrase it or provide a hint to get you started?"
                        </p>
                        <p className="mt-2">
                          "Let's approach this from a different angle. Can you
                          tell me about [simpler related concept]?"
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Right Panel - Evaluation */}
          <Card className="shadow-md">
            <CardHeader className="bg-gray-100 border-b">
              <CardTitle>Evaluation & Notes</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="bg-black h-40 rounded-md flex items-center justify-center text-white mb-4">
                {/* {videoEnabled ? (
                  <div className="text-center">
                  <Video className="h-8 w-8 mx-auto mb-2" />
                  <p>Video is enabled</p>
                  </div>
                  ) : (
                    <div className="text-center">
                    <VideoOff className="h-8 w-8 mx-auto mb-2" />
                    <p>Video is disabled</p>
                    </div>
                    )} */}
                <VideoCall sessionId={sessionId} role={role} />
              </div>

              <div className="space-y-3">
                <h3 className="font-medium">Evaluation Criteria</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Checkbox
                      id="technical"
                      checked={evaluationPoints.technicalAccuracy}
                      onCheckedChange={(checked) =>
                        setEvaluationPoints({
                          ...evaluationPoints,
                          technicalAccuracy: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="technical" className="ml-2">
                      Technical Accuracy
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="communication"
                      checked={evaluationPoints.communicationClarity}
                      onCheckedChange={(checked) =>
                        setEvaluationPoints({
                          ...evaluationPoints,
                          communicationClarity: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="communication" className="ml-2">
                      Communication Clarity
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="problem-solving"
                      checked={evaluationPoints.problemSolving}
                      onCheckedChange={(checked) =>
                        setEvaluationPoints({
                          ...evaluationPoints,
                          problemSolving: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="problem-solving" className="ml-2">
                      Problem-Solving Approach
                    </Label>
                  </div>
                  <div className="flex items-center">
                    <Checkbox
                      id="knowledge"
                      checked={evaluationPoints.depthOfKnowledge}
                      onCheckedChange={(checked) =>
                        setEvaluationPoints({
                          ...evaluationPoints,
                          depthOfKnowledge: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="knowledge" className="ml-2">
                      Depth of Knowledge
                    </Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium">Interviewer Notes</h3>
                <Textarea
                  placeholder="Add your notes about the candidate's response..."
                  className="min-h-[120px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center"
                >
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  Strong Answer
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center"
                >
                  <ThumbsDown className="h-4 w-4 mr-2" />
                  Weak Answer
                </Button>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline" className="flex items-center">
                <AlertCircle className="h-4 w-4 mr-2" />
                Flag for Review
              </Button>
              <Button className="flex items-center">
                <Save className="h-4 w-4 mr-2" />
                Save Evaluation
              </Button>
            </CardFooter>
          </Card>
        </div>
        {/* Bottom Panel - Candidate Response */}
        <Card className="mt-6 shadow-md">
          <CardHeader className="bg-gray-100 border-b">
            <CardTitle className="flex items-center justify-between">
              <span>Candidate Response</span>
              <div className="flex space-x-2">
                <Badge variant="outline" className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Response Time: 2:45
                </Badge>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[100px]">
              <p className="text-gray-500 italic">
                The candidate's response will appear here...
              </p>
            </div>
          </CardContent>
          <CardFooter className="border-t p-4 flex justify-between">
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex items-center">
                <Clipboard className="h-4 w-4 mr-2" />
                Copy Response
              </Button>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                Correct
              </Button>
              <Button variant="outline" size="sm" className="flex items-center">
                <XCircle className="h-4 w-4 mr-2 text-red-500" />
                Incorrect
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default InterviewerPanel;
