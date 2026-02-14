import React from "react";

const FruitButton = ({ name, color, onClick }) => {
  return (
    <>
      <button
        style={{
          backgroundColor: color,
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          margin: "5px",
          cursor: "pointer",
        }}
        onClick={onClick}
      >
        {name}
      </button>
    </>
  );
};

export default FruitButton;
