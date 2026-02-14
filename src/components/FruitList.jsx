// import React from "react";
// import FruitButton from "./FruitButton";
// const FruitList = () => {
//   const handleFruit = (fruitName) => {
//     alert(`You are ${fruitName}`);
//   };
//   const fruits = [
//     { id: 1, name: "Apple", color: "red" },
//     { id: 2, name: "Banana", color: "goldenrod" },
//     { id: 3, name: "Grapes", color: "purple" },
//   ];
//   return (
//     <>
//       <h1>Fruit Buttons</h1>
//       {fruits.map((fruit) => (
//         <FruitButton
//           key={fruit.id}
//           name={fruit.name}
//           color={fruit.color}
//           onClick={() => handleFruit(fruit.name)}
//         />
//       ))}
//     </>
//   );
// };

// export default FruitList;

import React from "react";
import FruitButton from "./FruitButton";
const FruitList = () => {
  const handleFruit = (fruitName) => {
    alert(`You are ${fruitName}`);
  };
  const fruits = [
    { id: 1, name: "Apple", color: "red" },
    { id: 2, name: "Banana", color: "goldenrod" },
    { id: 3, name: "Grapes", color: "purple" },
  ];
  return (
    <>
      <h1>Fruit Buttons</h1>
      {fruits.map((fruit) => (
        <FruitButton
          key={fruit.id}
          {...fruit}
          onClick={() => handleFruit(fruit.name)}
        />
      ))}
    </>
  );
};

export default FruitList;
