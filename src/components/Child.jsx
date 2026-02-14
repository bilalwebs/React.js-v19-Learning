// import React from "react";

// ! option 1
// const Child = (props) => {

//   console.log("Props: ", props);
//   const { data } = props; // destructuring
//   const { name, age, skill } = data; // object destructuring

//   // const { name, age, skill } = props;
//   // console.log("Props:", props);
//   // console.log("Name: ", props.name);
//   // console.log("Age: ", props.age);
//   // console.log("Skill: ", props.skill);
//   return (
//     <>
//       <h1>Child</h1>
//       <p>Name: {name}</p>
//       <p>Age: {age}</p>
//       <p>Skill: {skill}</p>
//       {/* <p>Name: {name}</p>
//       <p>Age: {age}</p>
//       <p>Skill: {skill}</p> */}
//     </>
//   );
// };

// export default Child;

// ! option 2
// import React from "react";

// const Child = ({ data }) => {
//   const { name, age, skill } = data;
//   return (
//     <>
//       <h1>Child</h1>
//       <p>Name: {name}</p>
//       <p>Age: {age}</p>
//       <p>Skill: {skill}</p>
//     </>
//   );
// };

// export default Child;



// ! option 3
import React from "react";

const Child = ({ name, age, skill }) => {
  return (
    <>
      <h1>Child</h1>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Skill: {skill}</p>
    </>
  );
};

export default Child;