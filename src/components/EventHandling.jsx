import React from "react";

const EventHandling = () => {
  const handleMsg = (e) => {
    console.log("Event:", e);
    console.log("Target:", e.target);
    console.log("Type:", e.type);
    console.log("Hello Msg");
  };

  const handleWelcomeUser = (user, e) => {
    console.log(`Hello ${user}!`);
    console.log("Event Type:", e.type);
  };

  return (
    <>
      {/* Event Handling */}

      {/* Simple event handling */}
      <button
        className="border-red-700 bg-cyan-500 p-5 m-5 text-center text-2xl"
        onClick={handleMsg}
      >
        Click Me
      </button>

      <br />
      <br />

      {/* Event + custom argument */}
      <button
        className="border-red-700 bg-cyan-500 p-5 m-5 text-center text-2xl"
        onClick={(e) => handleWelcomeUser("Bilal", e)}
      >
        Hello Bilal
      </button>
    </>
  );
};

export default EventHandling;
