import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

const CardInfo = [
  {
    title: "Personalized Roadmap",
    description: '"Get a customized roadmap to master your skills."',
    img: "roadmap.jpeg",
  },
  {
    title: "Personalized Interview",
    description: '"AI-generated or peer-to-peer interviews."',
    img: "Interview.jpeg",
  },
  {
    title: "Progress Tracking",
    description: '"Track your preparation milestones effectively."',
    img: "Premium.jpeg",
  },
];

const LandingPage = () => {
  return (
    <div className="mt-32 w-[90%] mx-auto max-w-[1200px] text-center">
      <section
        id="Home"
        className="text-center flex flex-col justify-center items-center "
      >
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

        <div className="mt-10 p-2  grid md:grid-cols-3 grid-col-1 md:grid cols-3 gap-8">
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
                >
                  Try Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gray-100 py-10 mt-10"></section>
    </div>
  );
};

export default LandingPage;
