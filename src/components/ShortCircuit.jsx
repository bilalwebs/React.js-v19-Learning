import React, { useState } from "react";

const ShortCircuit = () => {
  const [isLoggin, setLoggin] = useState(true);
  const [user, setUser] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <section className="w-full max-w-4xl p-10 bg-gray-100 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome to Short Circuit Evaluation
        </h1>

        {/* Short-circuit message */}
        {isLoggin && (
          <p className="text-lg text-gray-700 mb-4">You are loggin</p>
        )}

        {/* Conditional greeting */}
        <p className="text-lg text-gray-700 mb-8">
          {user ? `Hello ${user}` : "Please log in"}
        </p>

        {/* Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <button
            className="bg-blue-500 text-white py-4 px-6 text-lg rounded-lg hover:bg-blue-600 transition"
            onClick={() => setLoggin(!isLoggin)}
          >
            Toggle Login State
          </button>
          <button
            className="bg-green-500 text-white py-4 px-6 text-lg rounded-lg hover:bg-green-600 transition"
            onClick={() => setUser("Bilal")}
          >
            Set User
          </button>
          <button
            className="bg-red-500 text-white py-4 px-6 text-lg rounded-lg hover:bg-red-600 transition"
            onClick={() => setUser("")}
          >
            Clear User
          </button>
        </div>
      </section>
    </div>
  );
};

export default ShortCircuit;
