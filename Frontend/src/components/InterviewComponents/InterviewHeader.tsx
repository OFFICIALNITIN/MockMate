interface InterviewHeaderProps {
  sessionId: string;
  role: string;
}

const InterviewHeader: React.FC<InterviewHeaderProps> = ({
  sessionId,
  role,
}) => (
  <h2 className="text-xl font-bold">
    Interview - Session: {sessionId} ({role})
  </h2>
);

export default InterviewHeader;
