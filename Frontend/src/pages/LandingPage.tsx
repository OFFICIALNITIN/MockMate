import Navbar from "@/components/navbar/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { MutableRefObject } from "react";
import { useNavigate } from "react-router-dom";

const CardInfo = [
  {
    title: "Personalized Roadmap",
    description: '"Get a customized roadmap to master your skills."',
    img: "roadmap.jpeg",
    link: "/dashboard/roadmap",
  },
  {
    title: "Personalized Interview",
    description: '"AI-generated  interviews."',
    img: "Interview.jpeg",
    link: "/dashboard/ai-setup",
  },
  {
    title: "Friend to Friend",
    description: '"Get personalized feedback from your peers."',
    img: "Premium.jpeg",
    link: "/dashboard/setup-friendInterview",
  },
];

interface LandingPageProps {
  homeRef: MutableRefObject<null>;
  prepRef: MutableRefObject<null>;
}

const LandingPage = ({ homeRef, prepRef }: LandingPageProps) => {
  const navigate = useNavigate();
  return (
    <main>
      <Navbar homeRef={homeRef} prepRef={prepRef} />
      <div
        ref={homeRef}
        className="mt-32 w-full mx-auto max-w-[1200px] p-2 text-center"
      >
        {/* Hero Section */}
        <section className="text-center flex flex-col justify-center items-center ">
          <div className="flex flex-col md:flex-row items-center md:ml-[15%] justify-center">
            <h1 className="text-[40px] md:text-[64px] font-extrabold tracking-tight text-[#1A1A1A]">
              SAY GOODBYE
            </h1>

            <img
              src="hand.png"
              alt="hand"
              className=" relative w-[100px] md:w-[186px] md:left-[-30px] h-auto md:bottom-8"
            />
          </div>
          <h1 className="mt-4 md:mt-0 text-[24px] md:text-[40px] font-extrabold tracking-tight text-[#1A1A1A]">
            TO OUTDATED PREPARATION TECHNIQUES.
          </h1>

          <p className="mt-4 text-[24px] font-semibold">
            Welcome to the future of interview preparation
          </p>

          <div className="mt-5 p-0  grid md:grid-cols-3 grid-col-1 md:grid cols-3 gap-8">
            {CardInfo.map((features, index) => (
              <Card
                key={index}
                className=" w-[322px] h-[371px] bg-white  rounded-2xl p-5 flex flex-col items-center 
              bg-gradient-to-b from-[#4A97FD] to-[#85BCFC]
              "
              >
                <CardContent className="p-1">
                  <img
                    src={features.img}
                    alt={features.title}
                    className="w-[283px] h-[168px] rounded-2xl"
                  />
                  <CardDescription className="mt-5">
                    <p className="text-[18px] font-medium text-black">
                      {features.title}
                    </p>
                    <p className="mt-3 px-5 font-normal text-black italic text-[16px]">
                      {features.description}
                    </p>
                  </CardDescription>
                </CardContent>
                <CardFooter className="mt-5">
                  <Button
                    variant="default"
                    className="px-5 rounded-2xl bg-white font-semibold
                  text-black border-none hover:bg-white hover:text-[#4A97FD]"
                    onClick={() => navigate(features.link)}
                  >
                    Try Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
        {/* How to Kick Off Section */}
        <section ref={prepRef} className="hidden md:block lg:blockpy-10 mt-10">
          <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-center mb-6">
            How to kick off your Preparation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 items-center justify-items-center relative">
            {/* Step 1 */}
            <div className="w-full max-w-[232px] flex flex-col items-center relative text-center">
              <p className="font-medium text-[18px] md:text-[20px]">
                Complete Profile
              </p>
              <p className="text-sm md:text-base mt-1">
                Update profile details and your skills
              </p>
              <div
                className="flex items-center justify-center font-bold mb-10
              w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] bg-[#67AAFD] rounded-full"
              >
                01
              </div>
              <div className=" absolute right-[-30%] top-[60%] transform scale-y-[-1] -rotate-45">
                <img
                  src="curved-arrow.png"
                  alt="curved-arrow"
                  className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] "
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="w-full max-w-[232px] flex flex-col items-center relative text-center">
              <div
                className="flex items-center justify-center font-bold mt-[50%]
              w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] bg-[#67AAFD] rounded-full"
              >
                02
              </div>
              <p className="font-medium text-[18px] md:text-[20px] mt-2">
                Schedule Interview
              </p>
              <p className="text-sm md:text-base mt-1">
                Choose your type, experience level, and share your interview
                focus
              </p>
              <div className="absolute right-[-40%] top-[30%] transform rotate-45">
                <img
                  src="curved-arrow.png"
                  alt="curved-arrow"
                  className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px]"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="w-full max-w-[232px] flex flex-col items-center relative text-center">
              <p className="font-medium text-[18px] md:text-[20px]">
                Get the Feedback
              </p>
              <div
                className="flex items-center justify-center font-bold mt-5
              w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] bg-[#67AAFD] rounded-full"
              >
                03
              </div>
              <div className="absolute right-[-40%] top-[60%] transform scale-y-[-1] -rotate-45">
                <img
                  src="curved-arrow.png"
                  alt="curved-arrow"
                  className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px]"
                />
              </div>
            </div>

            {/* Step 4 */}
            <div className="w-full max-w-[232px] flex flex-col items-center relative text-center">
              <div
                className="flex items-center justify-center font-bold mt-[30%]
              w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] bg-[#67AAFD] rounded-full"
              >
                04
              </div>
              <p className="font-medium text-[18px] md:text-[20px] mt-2">
                Stand out from the competition
              </p>
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="w-full mt-10 bg-[#3E77EA] rounded-t-lg text-white py-1 ">
          <div className=" flex flex-row items-center justify-between px-3 py-2 font-semibold ">
            <p>Get connected with us on social network</p>
            <div className=" flex flex-row gap-2 md:gap-4 mt-2">
              <img
                src="instagram.png"
                alt="instagram"
                className="w-6 h-6 text-white border-2 rounded-full"
              />
              <img
                src="linkedin.png"
                alt="linkedin"
                className="w-6 h-6 border-2 rounded-full"
              />
              <img
                src="facebook.png"
                alt="facebook"
                className="w-6 h-6 border-2 rounded-full"
              />
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
};

export default LandingPage;
