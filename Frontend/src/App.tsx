import { useDispatch, useSelector } from "react-redux";

import { decrement, increment } from "./features/counter/counterSlice";
import Navbar from "./components/navbar/Navbar";

function App() {
  const count = useSelector(
    (state: { counter: { value: number } }) => state.counter.value
  );

  const dispatch = useDispatch();
  return (
    <main className="h-screen w-full px-10 py-2">
      <Navbar />
    </main>
  );
}

export default App;
