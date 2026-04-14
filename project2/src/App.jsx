import { useState } from "react";
import "./App.css";

function App() {
  const [current, setCurrent] = useState("");
  const [previous, setPrevious] = useState("");
  const [operator, setOperator] = useState("");

  const handleNumber = (num) => {
    setCurrent(current + num);
  };

  const handleOperator = (op) => {
    if (current === "") return;
    setOperator(op);
    setPrevious(current);
    setCurrent("");
  };

  const handleEqual = () => {
    if (!previous || !current) return;

    const num1 = Number(previous);
    const num2 = Number(current);

    let result = 0;

    if (operator === "+") {
      result = num1 + num2;
    } else if (operator === "-") {
      result = num1 - num2;
    }

    setCurrent(result.toString());
    setPrevious("");
    setOperator("");
  };

  const handleClearOne = () => {
    setCurrent(current.slice(0, -1));
  };

  const handleClearAll = () => {
    setCurrent("");
    setPrevious("");
    setOperator("");
  };

  const btn =
    "bg-white hover:bg-gray-200 active:scale-95 transition p-3 rounded-xl shadow text-lg font-semibold";

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-gray-200 p-6 rounded-2xl shadow-xl w-72">
        <h2 className="text-center text-xl font-bold mb-4">Calculator</h2>

        <input
          type="text"
          value={current || previous}
          readOnly
          className="w-full mb-4 p-3 text-right text-xl rounded-xl outline-none"
        />

        <div className="grid grid-cols-4 gap-3">
          <button className={btn} onClick={() => handleNumber("7")}>7</button>
          <button className={btn} onClick={() => handleNumber("8")}>8</button>
          <button className={btn} onClick={() => handleNumber("9")}>9</button>
          <button className={btn} onClick={() => handleOperator("+")}>+</button>

          <button className={btn} onClick={() => handleNumber("4")}>4</button>
          <button className={btn} onClick={() => handleNumber("5")}>5</button>
          <button className={btn} onClick={() => handleNumber("6")}>6</button>
          <button className={btn} onClick={() => handleOperator("-")}>-</button>

          <button className={btn} onClick={() => handleNumber("1")}>1</button>
          <button className={btn} onClick={() => handleNumber("2")}>2</button>
          <button className={btn} onClick={() => handleNumber("3")}>3</button>
          <button className="bg-green-400 hover:bg-green-500 p-3 rounded-xl shadow text-lg font-bold"
            onClick={handleEqual}>=</button>

          <button className={btn} onClick={() => handleNumber("0")}>0</button>
          <button className="bg-yellow-400 hover:bg-yellow-500 p-3 rounded-xl shadow text-lg font-bold"
            onClick={handleClearOne}>C</button>
          <button className="bg-red-400 hover:bg-red-500 p-3 rounded-xl shadow text-lg font-bold"
            onClick={handleClearAll}>AC</button>
        </div>
      </div>
    </div>
  );
}

export default App;
