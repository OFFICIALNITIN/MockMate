import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store";
import { LiveKitRoom, useTracks, VideoTrack } from "@livekit/components-react";
import "@livekit/components-styles";
import { Button } from "@/components/ui/button";
import { Track } from "livekit-client";
import { useEffect, useRef, useState } from "react";
import { AudioLines, Mic, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  addQAEntry,
  fetchAIQuestions,
  resetInterview,
  submitResponse,
  toNextQuestion,
} from "@/features/interview/interviewAI";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const AIinterview = () => {
  const { token, roomId } = useSelector((state: RootState) => state.interview);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const skillId = searchParams.get("skillId");
  const { userId } = useSelector((state: RootState) => state.users);
  const { questions, currentQuestionIndex, qaList } = useSelector(
    (state: RootState) => state.aiInterview
  );
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const hasShownFirstQuestion = useRef(false);

  console.log(questions);
  console.log(qaList);
  console.log(currentQuestionIndex);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'll be your AI interviewer today.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "AI",
    },
  ]);

  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const dispatch = useAppDispatch();
  const recognitionRef = useRef<any>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const timeNow = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMessage = {
      text: input,
      time: timeNow,
      sender: "you",
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentQuestion = questions[currentQuestionIndex];

    console.log(currentQuestion);

    if (currentQuestion) {
      dispatch(
        addQAEntry({
          question: currentQuestion,
          answer: input,
          type: "text",
          time: timeNow,
        })
      );
    }

    setInput("");

    const nextQ = questions[currentQuestionIndex + 1];

    if (nextQ) {
      setTimeout(() => {
        const aiMessage = {
          text: nextQ.question,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          sender: "AI",
        };
        setMessages((prev) => [...prev, aiMessage]);
      }, 1000);
    } else {
      setTimeout(() => {
        const aiMessage = {
          text: "🎉 Thank you! You've completed the AI interview. You may now finish or review your responses.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          sender: "AI",
        };
        setMessages((prev) => [...prev, aiMessage]);
      }, 1000);
    }
  };

  //Speech recognition function
  const startVoiceRecognition = () => {
    const recognition = new (window.SpeechRecognition ||
      window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      console.log(event);
      const transcript = event.results[0][0].transcript;
      console.log(transcript);
      setInput(transcript);
    };

    recognition.onend = () => {
      setIsRecording(false);
      handleSend();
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
  };

  useEffect(() => {
    if (!userId || !skillId) throw new Error("user and skill required.");
    dispatch(
      fetchAIQuestions({
        userId: userId,
        skillId: skillId,
        interviewType: "AI",
      })
    );
  }, [userId, skillId, dispatch]);

  useEffect(() => {
    if (
      questions.length > 0 &&
      currentQuestionIndex === 0 &&
      !hasShownFirstQuestion.current
    ) {
      const firstQuestion = {
        text: questions[0].question,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "AI",
      };
      console.log(firstQuestion);
      setMessages((prev) => [...prev, firstQuestion]);
      hasShownFirstQuestion.current = true;
    }
  }, [questions, currentQuestionIndex]);

  const exitInterview = () => {
    dispatch(resetInterview());
    navigate("/dashboard/ai-setup");
  };

  const finishInterview = () => {
    try {
      if (!userId || !skillId) throw new Error("Something went wrong.");
      dispatch(submitResponse({ userId, skillId }));
      navigate("/dashboard/feedback");
      toast({
        description: "Response submitted!",
        className: "bg-green-600 text-white font-semibold",
      });
    } catch (error) {
      toast({
        description: "Something went wrong while submitting response.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  if (!token || !roomId) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-gray-100">
      {/* Navbar */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <Button
          onClick={exitInterview}
          className="bg-blue-600 text-white hover:bg-white hover:text-blue-600"
        >
          &larr; Exit Interview
        </Button>
        <div className="text-lg font-semibold">AI Interview Session</div>
        <Button
          onClick={finishInterview}
          className="bg-blue-600 text-white hover:bg-white hover:text-blue-600"
        >
          Finish Interview &rarr;
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 p-6 gap-6">
        {/* Left Panel: Video + Interview Tips */}
        <div className="flex flex-col w-[400px]">
          {/* Video Section */}
          <div className="h-[400px] bg-black rounded-lg overflow-hidden flex items-center justify-center">
            <LiveKitRoom
              serverUrl="wss://mockmate-ivq714ab.livekit.cloud"
              token={token}
              connect={true}
              video={true}
              audio={true}
            >
              <SelfView />
            </LiveKitRoom>
          </div>

          {/* Interview Tips Below Video */}
          <div className="bg-gray-200 p-4 rounded-lg shadow-md mt-4">
            <h3 className="text-md font-semibold">Interview Tips</h3>
            <ul className="text-sm text-black space-y-2 mt-2">
              <li>✅ Speak clearly and at a moderate pace</li>

              <li>✅ Maintain eye contact with the camera</li>
              <li>✅ Take a moment to think before answering</li>
            </ul>
          </div>
        </div>

        {/* Right Panel: Chat Messages */}
        <div className="flex-1 flex flex-col bg-white p-4 rounded-lg shadow-md max-h-[calc(100vh-120px)]">
          <div
            className="flex-1 space-y-4 overflow-y-scroll"
            ref={chatContainerRef}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "AI" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-xs p-3 rounded-lg text-sm ${
                    msg.sender === "AI"
                      ? "bg-gray-200 text-black"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {msg.text}
                  <div
                    className={`text-xs text-gray-500 mt-1 ${
                      msg.sender === "AI" ? "text-gray-600" : "text-white"
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-4 flex flex-col gap-3">
            {/* Textarea for larger text input */}
            <div className="flex gap-2 items-end">
              <textarea
                className="flex-1 p-3 border rounded-lg resize-none min-h-[80px] max-h-[200px] overflow-y-auto focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Type your response here... You can write multiple lines and longer answers."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  // Allow Shift+Enter for new lines, Enter alone sends message
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                rows={3}
              />
              <div className="flex flex-col gap-2">
                <Button
                  onClick={toggleVoiceInput}
                  variant="ghost"
                  size="sm"
                  className={`${
                    isRecording ? "!bg-red-500 animate-pulse text-white" : ""
                  } h-10 w-10`}
                  title={isRecording ? "Stop Recording" : "Start Voice Input"}
                >
                  {isRecording ? <AudioLines size={18} /> : <Mic size={18} />}
                </Button>
                <Button
                  onClick={handleSend}
                  size="sm"
                  className="h-10 w-10 bg-blue-600 hover:bg-blue-700"
                  title="Send Message"
                  disabled={!input.trim()}
                >
                  <Send size={18} />
                </Button>
              </div>
            </div>

            {/* Helper text */}
            <div className="text-xs text-gray-500 flex justify-between items-center">
              <span>Press Shift+Enter for new line, Enter to send</span>
              <span
                className={`${input.length > 500 ? "text-orange-500" : ""}`}
              >
                {input.length} characters
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Self Camera Component
const SelfView = () => {
  const tracks = useTracks([Track.Source.Camera]);

  return (
    <div className="relative w-full h-full flex justify-center items-center">
      {tracks.map((track) => (
        <VideoTrack key={track.sid} trackRef={track} />
      ))}
      <span className="absolute bottom-2 right-2 text-sm text-white bg-black px-2 py-1 rounded">
        You (Candidate)
      </span>
      {tracks.length === 0 && <p className="text-white">No Camera Detected</p>}
    </div>
  );
};

export default AIinterview;
