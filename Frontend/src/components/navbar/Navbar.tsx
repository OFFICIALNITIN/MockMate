import React, { MutableRefObject } from "react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface LandingPageProps {
  homeRef: MutableRefObject<null>;
  prepRef: MutableRefObject<null>;
}

const Navbar = ({ homeRef, prepRef }: LandingPageProps) => {
  const user = useSelector((state: RootState) => state.auth.token);

  const scrollToSection = (sectionRef: React.RefObject<HTMLElement>) => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed z-[100] top-[10px] left-0 right-0 mx-auto w-[90%] max-w-[1200px] h-[75px]
     bg-gradient-to-r rounded-2xl from-[#E4EFFF] to-[#67AAFD] flex items-center justify-between"
    >
      <aside className="flex items-center">
        <img src="mockMate_logo.png" alt="mockMate" className="w-36 h-auto" />
      </aside>
      <nav className="absolute left-[55%]  hidden md:block">
        <ul className="flex items-center p-2  gap-5 list-none cursor-pointer">
          <Link to="/">
            <li
              onClick={() => scrollToSection(homeRef)}
              className="flex flex-col px-8 py-3 justify-center border-2 rounded-3xl border-transparent
            w-auto h-auto transition ease-in hover:border-[#85BCFC] hover:bg-white hover:text-[#3E77EA] "
            >
              <a className="font-medium tracking-wider text-lg mx-auto">Home</a>
            </li>
          </Link>
          <li
            onClick={() => scrollToSection(prepRef)}
            className="flex flex-col px-8 py-3 justify-center border-2 rounded-3xl border-transparent 
           w-auto h-auto transition ease-in hover:border-[#85BCFC] hover:bg-white hover:text-[#3E77EA]"
          >
            <a className="font-medium tracking-wider  text-lg mx-auto">
              Features
            </a>
          </li>
          {/* <li
            className="flex flex-col px-8 py-3 justify-center border-2 rounded-3xl border-transparent
            w-auto h-auto transition ease-in hover:border-[#85BCFC] hover:bg-white hover:text-[#3E77EA]"
          >
            <a className="font-medium tracking-wider  text-lg mx-auto">About</a>
          </li> */}
        </ul>
      </nav>
      <aside className=" absolute flex items-center right-[5%]">
        {user ? (
          <Link to="/dashboard/">
            <Button
              variant="outline"
              className="bg-[#3E77EA] text-[#FFF9F9] font-semibold text-md rounded-3xl border-[3px] border-[#FFF9F9]
            py-6 px-6 hover:border-[#3E77EA] hover:bg-[#FFF9F9] hover:text-[#3E77EA]"
            >
              Dashboard
            </Button>
          </Link>
        ) : (
          <Link to="/login">
            <Button
              variant="outline"
              className="bg-[#3E77EA] text-[#FFF9F9] font-semibold text-md rounded-3xl border-[3px] border-[#FFF9F9]
            py-6 px-6 hover:border-[#3E77EA] hover:bg-[#FFF9F9] hover:text-[#3E77EA]"
            >
              Get Started
            </Button>
          </Link>
        )}
      </aside>
    </header>
  );
};

export default Navbar;
