import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

import { Textarea } from "@/components/ui/textarea";
import {
  Mic,
  MicOff,
  Clock,
  Send,
  Code,
  PenTool,
  HelpCircle,
  ThumbsUp,
  Loader2,
  CheckCircle,
  AlertCircle,
  Video,
  VideoOff,
} from "lucide-react";
import VideoCall from "./VideoCall";
import { Room, RoomEvent } from "livekit-client";

interface Props {
  sessionId: string;
  role: string;
}

const IntervieweePanel = ({ sessionId, role }: Props) => {
  console.log(sessionId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [videoEnabled, setVideoEnabled] = useState(
      true
    );
    const [audioEnabled, setAudioEnabled] = useState(true);
  interface Question {
    question: string;
    index: number;
    total: number;
    topic: string;
    difficulty: string;
  }

  const [receivedQuestion, setReceivedQuestion] = useState<Question | null>(null);
  const [answerMode, setAnswerMode] = useState<"text" | "code" | "voice">(
    "text"
  );
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedAnswers, setSubmittedAnswers] = useState<{
    [key: number]: string;
  }>({});
    const recognitionRef = useRef<any>(null);
    const [room, setRoom] = useState<Room | null>(null);

  const [isRecording, setIsRecording] = useState(false);

  const toggleCamera = () => setVideoEnabled((v) => !v);
const toggleMic = () => setAudioEnabled((a) => !a);

const handleRoomReady = (room: Room) => {
  setRoom(room);

  if (role.toLowerCase() === "interviewee") {
    room.on(RoomEvent.DataReceived, (payload) => {
      try {
        const decoded = new TextDecoder().decode(payload);
        const data = JSON.parse(decoded);
        if (data.type === "question") {
          console.log("Received question from interviewer:", data.payload);
          setReceivedQuestion(data.payload);
        }
      } catch (err) {
        console.error("Error parsing data message", err);
      }
    });
  }
};

  const mockQuestions = [
    {
      id: 1,
      question:
        "What is React and how does it differ from other JavaScript frameworks?",
      category: "React Fundamentals",
      difficulty: "Easy",
      timeEstimate: 3,
    },
    {
      id: 2,
      question: "Explain the difference between state and props in React.",
      category: "React Fundamentals",
      difficulty: "Medium",
      timeEstimate: 4,
    },
    {
      id: 3,
      question: "What are React hooks? Explain useState and useEffect.",
      category: "React Hooks",
      difficulty: "Medium",
      timeEstimate: 4,
    },
    {
      id: 4,
      question:
        "Describe the React component lifecycle and how hooks relate to it.",
      category: "React Advanced",
      difficulty: "Hard",
      timeEstimate: 5,
    },
    {
      id: 5,
      question: "What is Redux and when would you use it?",
      category: "State Management",
      difficulty: "Hard",
      timeEstimate: 5,
    },
  ];

  const startVoiceRecognition = () => {
    const recognition = new (window.SpeechRecognition ||
      window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      console.log(event);
      const transcript = event.results[0][0].transcript;
      console.log(transcript);
      setAnswer(transcript);
    };

    recognition.onend = () => {
      setIsRecording(false);
      
    };

    recognition.onerror = (event: any) => {
      console.error("Speech Recognition Error: ", event.error);
      setIsRecording(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsRecording(true);
  };

  const toggleVoiceInput = () => {
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop(); // Stop the current recognition session
    } else {
      startVoiceRecognition();
    }
  }

  console.log(isRecording)

  

 

  const handleSubmitAnswer = () => {
    if (!answer.trim()) return;
  
    setIsSubmitting(true);
  
    if (room && role === "interviewee") {
      const payload = {
        type: "answer",
        payload: {
          question: receivedQuestion?.question,
          index: receivedQuestion?.index,
          answer: answer,
          timestamp: new Date().toISOString()
        },
      };
  
      // Send through LiveKit
      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(payload));
      
      room.localParticipant.publishData(data, { reliable: true })
        .then(() => {
          setSubmittedAnswers({
            ...submittedAnswers,
            [currentQuestionIndex]: answer,
          });
          setIsSubmitting(false);
        })
        .catch((error) => {
          console.error("Failed to send answer:", error);
          setIsSubmitting(false);
        });
    } else {
      // Fallback for testing
      setTimeout(() => {
        setSubmittedAnswers({
          ...submittedAnswers,
          [currentQuestionIndex]: answer,
        });
        setIsSubmitting(false);
      }, 1000);
    }
  };

  const handleSkipQuestion = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswer("");
    }
  };

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === mockQuestions.length - 1;
  const hasAnsweredCurrent =
    submittedAnswers[currentQuestionIndex] !== undefined;
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Panel - Interviewer Video */}
        <Card className="shadow-md ">
          <CardHeader className="bg-gray-100 border-b flex flex-row items-center justify-between">
            <CardTitle>Interviewer</CardTitle>

            <Button
                    variant="outline"
                    size="icon"
                    className={videoEnabled ? "bg-blue-100" : ""}
                    onClick={toggleCamera}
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
                    onClick={toggleMic}
                  >
                    {audioEnabled ? (
                      <Mic className="h-4 w-4" />
                    ) : (
                      <MicOff className="h-4 w-4" />
                    )}
                  </Button>
          </CardHeader>
          <CardContent className="p-4">
            <div className="bg-black w h-auto rounded-md flex items-center justify-center text-white">
              {/* <div className="text-center">
                <VideoOff className="h-8 w-8 mx-auto mb-2" />
                <p>Video unavailable</p>
              </div> */}
              <VideoCall sessionId={sessionId} role={role} onRoomReady={handleRoomReady} videoEnabled={videoEnabled} audioEnabled={audioEnabled} />
            </div>  
          </CardContent>
        </Card>

        {/* Middle Panel - Your Video */}

        {/* Right Panel - Interview Status */}
        <Card className="shadow-md">
          <CardHeader className="bg-gray-100 border-b">
            <CardTitle>Interview Status</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Current Question:</span>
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


              <div className="space-y-1">
                <div className="text-sm font-medium">Questions Answered:</div>
                <div className="flex space-x-1">
                 
                    <div
                      
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs bg-blue-100 text-blue-800 border border-blue-300 `}
                    >
                      {(receivedQuestion?.index ?? 0) + 1}
                    </div>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="text-sm font-medium mb-1">Tips:</div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Be concise and specific in your answers</li>
                  <li>• Use examples to illustrate your points</li>
                  <li>• It's okay to take a moment to think</li>
                  <li>• Ask for clarification if needed</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Question and Answer Panel */}
      <Card className="mt-6 shadow-md">
        <CardHeader className="bg-gray-100 border-b">
          <CardTitle className="flex items-center justify-between">
            <span>Current Question</span>

          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="text-lg font-medium mb-2">Question:</h3>
              <p className="text-gray-800">{receivedQuestion?.question || currentQuestion.question}</p>
            </div>

            {hasAnsweredCurrent ? (
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <div className="flex items-center mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <h3 className="text-lg font-medium">
                    Your Answer (Submitted):
                  </h3>
                </div>
                <p className="text-gray-800">
                  {submittedAnswers[currentQuestionIndex]}
                </p>
              </div>
            ) : (
              <>
                <div className="flex space-x-2 mb-2">
                  <Button
                    variant={answerMode === "text" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAnswerMode("text")}
                    className="flex items-center"
                  >
                    <PenTool className="h-4 w-4 mr-2" />
                    Text
                  </Button>
                  <Button
                    variant={answerMode === "code" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAnswerMode("code")}
                    className="flex items-center"
                  >
                    <Code className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    variant={answerMode === "voice" ? "default" : "outline"}
                    size="sm"
                    onClick={toggleVoiceInput}
                    className="flex items-center"
                    disabled={!audioEnabled}
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Voice
                  </Button>
                </div>

                {isRecording ? (
                  <div className="border rounded-md p-6 min-h-[150px] flex items-center justify-center">
                    {isRecording ? (
                      <div className="text-center">
                        <div className="flex justify-center space-x-1 mb-3">
                          <div className="w-1 h-8 bg-blue-500 animate-pulse rounded-full"></div>
                          <div className="w-1 h-12 bg-blue-500 animate-pulse rounded-full"></div>
                          <div className="w-1 h-6 bg-blue-500 animate-pulse rounded-full"></div>
                          <div className="w-1 h-10 bg-blue-500 animate-pulse rounded-full"></div>
                          <div className="w-1 h-4 bg-blue-500 animate-pulse rounded-full"></div>
                        </div>
                        <p className="text-gray-500">
                          Speaking... (Microphone active)
                        </p>
                      </div>
                    ) : (
                      <div className="text-center text-gray-500">
                        <MicOff className="h-8 w-8 mx-auto mb-2" />
                        <p>Enable your microphone to use voice answer</p>
                      </div>
                    )}
                  </div>
                ) : answerMode === "code" ? (
                  <div className="border rounded-md overflow-hidden">
                    <div className="bg-gray-800 text-white p-2 text-sm flex justify-between items-center">
                      <span>JavaScript / React</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs text-white hover:text-white"
                      >
                        Format Code
                      </Button>
                    </div>
                    <Textarea
                      placeholder="// Write your code here..."
                      className="min-h-[150px] font-mono text-sm p-3 border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                    />
                  </div>
                ) : (
                  <Textarea
                    placeholder="Type your answer here..."
                    className="min-h-[150px]"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                  />
                )}
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="border-t p-4 flex justify-between">
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex items-center">
              <HelpCircle className="h-4 w-4 mr-2" />
              Ask for Clarification
            </Button>
            {!hasAnsweredCurrent && (
              <Button
                variant="outline"
                size="sm"
                className="flex items-center"
                onClick={handleSkipQuestion}
              >
                {isLastQuestion ? "Skip (End Interview)" : "Skip Question"}
              </Button>
            )}
          </div>
          <div>
            {!hasAnsweredCurrent && (
              <Button
                className="flex items-center"
                onClick={handleSubmitAnswer}
                disabled={isSubmitting || !answer.trim()}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Answer
                  </>
                )}
              </Button>
            )}
            {hasAnsweredCurrent && !isLastQuestion && (
              <Button
                className="flex items-center"
                onClick={() =>
                  setCurrentQuestionIndex(currentQuestionIndex + 1)
                }
              >
                Next Question
              </Button>
            )}
            {hasAnsweredCurrent && isLastQuestion && (
              <Button className="flex items-center">
                <ThumbsUp className="h-4 w-4 mr-2" />
                Finish Interview
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      {/* Interview Guidelines */}
      <Card className="mt-6 shadow-md">
        <CardHeader className="bg-gray-100 border-b">
          <CardTitle>Interview Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <Tabs defaultValue="tips">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tips">Tips & Advice</TabsTrigger>
              <TabsTrigger value="technical">
                Technical Expectations
              </TabsTrigger>
              <TabsTrigger value="process">Interview Process</TabsTrigger>
            </TabsList>
            <TabsContent value="tips" className="p-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                  <span>
                    Take a moment to gather your thoughts before answering
                    complex questions.
                  </span>
                </li>
                <li className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                  <span>
                    Use the STAR method (Situation, Task, Action, Result) for
                    behavioral questions.
                  </span>
                </li>
                <li className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                  <span>
                    It's okay to ask for clarification if you don't understand a
                    question.
                  </span>
                </li>
                <li className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                  <span>
                    Explain your thought process when solving technical
                    problems.
                  </span>
                </li>
              </ul>
            </TabsContent>
            <TabsContent value="technical" className="p-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>
                    Demonstrate understanding of core React concepts
                    (components, props, state).
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>
                    Show familiarity with modern JavaScript features (ES6+).
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>
                    Explain state management approaches and when to use them.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>
                    Discuss performance optimization techniques for React
                    applications.
                  </span>
                </li>
              </ul>
            </TabsContent>
            <TabsContent value="process" className="p-4">
              <ol className="space-y-2 text-sm list-decimal pl-5">
                <li>Introduction and background discussion (5 minutes)</li>
                <li>
                  Technical questions about React fundamentals (10 minutes)
                </li>
                <li>
                  Advanced React concepts and state management (10 minutes)
                </li>
                <li>Problem-solving approach and best practices (5 minutes)</li>
                <li>Your questions for the interviewer (5 minutes)</li>
              </ol>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntervieweePanel;
