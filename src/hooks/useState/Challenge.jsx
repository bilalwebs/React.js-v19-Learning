import { useState } from "react";

const CounterChallenge = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleIncrement = () => setCount((prev) => prev + step);
  const handleDecrement = () => setCount((prev) => prev - step);
  const handleReset = () => setCount(0);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[420px] text-center">
        <h1 className="text-2xl font-semibold mb-6">useState Challenge</h1>

        <p className="text-xl mb-6">
          Count:
          <span className="font-bold text-blue-600 text-3xl ml-2">{count}</span>
        </p>

        <div className="mb-6">
          <label className="text-base font-medium">
            Step:
            <input
              type="number"
              className="ml-3 w-20 border border-gray-300 rounded px-3 py-2"
              value={step}
              onChange={(e) => setStep(Math.abs(Number(e.target.value)))}
            />
          </label>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleIncrement}
            disabled={count + step > 100}
            className="px-5 py-2 bg-blue-500 text-white rounded 
                       hover:bg-blue-600 
                       disabled:bg-gray-400 
                       disabled:cursor-not-allowed"
          >
            Increment
          </button>

          <button
            onClick={handleDecrement}
            disabled={count - step < 0}
            className="px-5 py-2 bg-red-500 text-white rounded 
                       hover:bg-red-600 
                       disabled:bg-gray-400 
                       disabled:cursor-not-allowed"
          >
            Decrement
          </button>

          <button
            onClick={handleReset}
            className="px-5 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterChallenge;
