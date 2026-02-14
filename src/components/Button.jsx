// import React from "react";

// const Button = ({text,color,onClick}) => {
//   const buttonStyle = {
//     padding: "10px 20px",
//     backgroundColor:color,
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     margin: "5px",
//   };
//   return (
//     <>
//       <button style={buttonStyle} onClick={onClick}>
//         {text}
//       </button>
//     </>
//   );
// };

// export default Button;

import React from "react";

const Button = ({ text, color, onClick }) => {
  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: color,
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    margin: "5px",
  };
  return (
    <>
      <button style={buttonStyle} onClick={onClick}>
        {text}
      </button>
    </>
  );
};

export default Button;
