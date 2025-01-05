// import { useDispatch, useSelector } from "react-redux";

// import { decrement, increment } from "./features/counter/counterSlice";
import LoginPage from "./components/login-page/LoginPage";
import Navbar from "./components/navbar/Navbar";
import LandingPage from "./pages/LandingPage";
import { useRef } from "react";

function App() {
  // const count = useSelector(
  //   (state: { counter: { value: number } }) => state.counter.value
  // );

  // const dispatch = useDispatch();

  const homeRef = useRef(null);
  const prepRef = useRef(null);

  return (
    <main className="h-screen w-full px-10 py-2">
      <Navbar homeRef={homeRef} prepRef={prepRef} />
      <section>
        {/* <LandingPage homeRef={homeRef} prepRef={prepRef} /> */}
        <LoginPage />
      </section>
    </main>
  );
}

export default App;
