import React, { useState } from "react";

const State = () => {
  const [value, setValue] = useState(0);
  console.log("Parent Component");

  const handleButtonClick = () => {
    setValue(value + 1);
  };

  return (
    <section className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="flex gap-8">
        {/* Parent Component Box */}
        <div className="w-[300px] h-[200px] bg-white rounded-xl shadow-md border flex flex-col items-center justify-center gap-4">
          <h2 className="text-lg font-semibold text-gray-600">
            Parent Component
          </h2>

          <h1 className="text-3xl font-bold text-blue-600">{value}</h1>

          <button
            onClick={handleButtonClick}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Increment
          </button>
        </div>

        {/* Child Component Box */}
        <ChildComponent count={value} />
      </div>
    </section>
  );
};

export default State;

const ChildComponent = ({ count }) => {
  console.log("Child Component");

  return (
    <div className="w-[300px] h-[200px] bg-yellow-200 rounded-xl shadow-md border flex items-center justify-center">
      <h1 className="text-xl font-semibold text-gray-700">
        Child Component - {count}
      </h1>
    </div>
  );
};
