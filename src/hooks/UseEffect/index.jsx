import React, { useEffect } from "react";

const UseEffectReact = () => {
    useEffect(() => {
      console.log("hello Bilal");
    }, []);

  useEffect(() => {
    console.log("Main har baar chalta hoon");
  });

  useEffect(() => {
    console.log("Main sirf component load hone par ek baar chalta hoon");
  }, []); // Khali array

  return (
    <>
      {" "}
      <h1>UseEffectReact</h1>
    </>
  );
};

export default UseEffectReact;
