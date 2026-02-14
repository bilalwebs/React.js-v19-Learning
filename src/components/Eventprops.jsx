import React from "react";

const Eventprops = () => {
  const handleWelcomeUser = (user) => {
    alert(`Hey ${user}`);
  };

  const handleHover = () => {
    alert("Hey Hovering");
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Event Props Example
      </h1>

      <WelcomeUser
        onClick={() => handleWelcomeUser("Bilal")}
        onMouseEnter={handleHover}
      />
    </div>
  );
};

export default Eventprops;

const WelcomeUser = ({ onClick, onMouseEnter }) => {
  const handleGreeting = () => {
    console.log("Hello welcome user");
    onClick(); // 👈 function call
  };

  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={onClick}
        className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Click
      </button>

      <button
        onMouseEnter={onMouseEnter}
        className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Hover Me
      </button>

      <button
        onClick={handleGreeting}
        className="bg-purple-500 text-white px-5 py-2 rounded-lg hover:bg-purple-600 transition"
      >
        Greeting
      </button>
    </div>
  );
};
