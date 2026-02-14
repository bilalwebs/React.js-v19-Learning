import React from "react";
import Button from "./components/Button";

const Pratice = () => {
  // const student = [1, 3];
  // const sayHello = () => {
  //   alert("Hello Button Clicked");
  // };

  // const sayBye = () => {
  //   alert("Bye Button Clicked");
  // };

  const handleMsg = (msg) => {
    alert(msg);
  };

  const actions = [
    { id: 1, text: "Add", color: "green" },
    { id: 2, text: "Edit", color: "orange" },
    { id: 3, text: "Delete", color: "red" },
  ];

  return (
    <>
      <h1>Interview</h1>
      {/* <p>{student.length && "No Student Found"}</p> */}

      {/* 1st  */}
      {/* <p>{student.length===0 && "No Student Found"}</p> */}

      {/* 2nd  */}
      {/* <p>{!student.length && "No Student Found"}</p>
      <p>Number of Students: {student.length}</p> */}

      {/* 3rd  */}
      {/* <p>{Boolean(student.length) && "No Student Found"}</p>
      <p>Number of Students: {student.length}</p> */}

      {/* pratrice work */}
      {/* <Button text="Login" color={"green"} onClick={sayHello} /> */}
      {/* <Button text="Logout" color={"red"} onClick={sayBye} /> */}

      {actions.map((button) => (
        <Button
          key={button.id}
          text={button.text}
          color={button.color}
          onClick={() => handleMsg(`${button.text} Click`)}
        />
      ))}
    </>
  );
};

export default Pratice;
