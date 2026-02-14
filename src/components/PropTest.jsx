import React from "react";

const PropTest = ({ name, cast }) => {
  console.log("Name: ", name);
  console.log("Cast: ", cast);
  return (
    <>
      <h1>Sub PropTest</h1>
      <p>Name: {name}</p>
      <p>Cast: {cast}</p>
    </>
  );
};

export default PropTest;
