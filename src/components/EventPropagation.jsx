import React from "react";

const EventPropagation = () => {
  const handleGrandParent = (event) => {
    event.stopPropagation()
    console.log("Grandparent clicked");
  };

  const handleParentClick = (event) => {
    event.stopPropagation();
    console.log("Parent clicked");
  };

  const handleChildClick = (event) => {
    console.log(event);
    console.log("Child clicked");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-100">
      {/* Grand Parent */}
      <div
        onClick={handleGrandParent}
        className="w-[700px] h-[450px] bg-red-200 border-4 border-red-500 rounded-2xl flex flex-col items-center justify-center gap-6"
      >
        <h2 className="text-xl font-bold">Grand Parent</h2>

        {/* Parent */}
        <div
          onClick={handleParentClick}
          className="w-[500px] h-[300px] bg-blue-200 border-4 border-blue-500 rounded-2xl flex flex-col items-center justify-center gap-6"
        >
          <h3 className="text-lg font-semibold">Parent</h3>

          {/* Child */}
          <button
            onClick={handleChildClick}
            className="w-[180px] h-[60px] bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition"
          >
            Child Button
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventPropagation;
