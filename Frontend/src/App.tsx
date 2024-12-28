import { useDispatch, useSelector } from "react-redux";
import { ModeToggle } from "./components/mode-toggle";
import { decrement, increment } from "./features/counter/counterSlice";

function App() {
  const count = useSelector(
    (state: { counter: { value: number } }) => state.counter.value
  );

  const dispatch = useDispatch();
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <ModeToggle />
      <div className="w-[340px] h-full bg-slate-800 flex flex-col items-center justify-center rounded-md py-2">
        <button
          className="w-[100px] h-[30px] bg-slate-400 text-black rounded-lg flex flex-col font-semibold items-center justify-center"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <span>{count}</span>
        <button
          className="w-[100px] h-[30px] bg-slate-400 text-black rounded-lg flex flex-col font-semibold items-center justify-center"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default App;
