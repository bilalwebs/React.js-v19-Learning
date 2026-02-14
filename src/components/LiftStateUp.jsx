import React, { useState } from "react";

const LiftStateUp = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    // Main Container: Screen ke center mein content lane ke liye
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          State Lifting Demo
        </h1>
        
        <div className="space-y-6">
          <InputComponent inputVal={inputValue} setVal={setInputValue} />
          <DisplayComponent inputVal={inputValue} />
        </div>
      </div>
    </div>
  );
};

const InputComponent = ({ inputVal, setVal }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-600">Enter Name:</label>
      <input
        type="text"
        placeholder="Type something..."
        value={inputVal}
        onChange={(e) => setVal(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
      />
    </div>
  );
};

const DisplayComponent = ({ inputVal }) => {
  return (
    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
      <p className="text-gray-700 font-medium">
        Current Value: 
        <span className="ml-2 text-blue-600 font-bold">
          {inputVal || "Empty"}
        </span>
      </p>
    </div>
  );
};

// export default LiftStateUp;


// import React, { useState } from "react";

// 1. Parent Component (The Boss)
const ParentContainer = () => {
  // State yahan "Lift" karke rakhi gayi hai
  const [sharedText, setSharedText] = useState("");

  return (
    <div className="p-10 bg-gray-50 min-h-screen flex flex-col items-center gap-6">
      <h1 className="text-xl font-bold">Parent Component</h1>
      
      {/* Dono bacho ko state aur function as Props bhej diye */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <ChildInput sharedText={sharedText} setSharedText={setSharedText} color="blue" />
        <ChildInput sharedText={sharedText} setSharedText={setSharedText} color="green" />
      </div>

      <div className="mt-6 p-4 bg-white shadow rounded-lg w-full max-w-2xl text-center">
        <p className="text-gray-500 italic">Dono inputs upar wali state se jude hain!</p>
      </div>
    </div>
  );
};

// 2. Child Component (Input)
const ChildInput = ({ sharedText, setSharedText, color }) => {
  const borderColor = color === "blue" ? "border-blue-500" : "border-green-500";

  return (
    <div className={`p-4 border-2 ${borderColor} rounded-lg bg-white shadow-sm`}>
      <h2 className="font-semibold mb-2 capitalize">{color} Child</h2>
      <input
        type="text"
        value={sharedText}
        onChange={(e) => setSharedText(e.target.value)} // State update parent mein hogi
        placeholder="Type here..."
        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-opacity-50"
      />
    </div>
  );
};

export default ParentContainer;