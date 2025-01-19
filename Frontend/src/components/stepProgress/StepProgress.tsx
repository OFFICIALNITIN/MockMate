import React from "react";

interface StepProgressProps {
  currentStep: number;
}

const steps = ["User Details", "Skills", "Assessment"];

const StepProgress = ({ currentStep }: StepProgressProps) => {
  return (
    <div className="flex items-center justify-between w-full  p-4 rounded-md">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep > index + 1
                ? "bg-green-500 text-white"
                : currentStep === index + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-400 text-gray-700"
            }`}
          >
            {currentStep > index + 1 ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              index + 1
            )}
          </div>
          <span
            className={`ml-2 ${
              currentStep > index + 1
                ? "text-green-500"
                : currentStep === index + 1
                ? "text-blue-500"
                : "text-gray-700"
            }`}
          >
            {step}
          </span>

          {index < steps.length - 1 && (
            <div
              className={`w-[400px] m-3 bg-gray-400  h-[2px]  mx-4${
                currentStep > index + 1 ? "bg-green-500" : "bg-gray-400"
              }`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StepProgress;
