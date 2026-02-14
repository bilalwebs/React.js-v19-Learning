import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  //   console.log(useState(6));

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-12 rounded-2xl shadow-xl text-center w-[420px]">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">useState Hook</h1>

        <p className="text-5xl font-semibold text-blue-600 mb-8">{count}</p>

        <div className="flex justify-center gap-6">
          <button
            className="bg-green-500 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-600 transition"
            onClick={() => setCount(count + 1)}
          >
            Increment
          </button>

          <button
            className="bg-red-500 text-white px-8 py-3 rounded-lg text-lg hover:bg-red-600 transition"
            onClick={() => {
              if (count > 0) {
                setCount(count - 1);
              }
            }}
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
