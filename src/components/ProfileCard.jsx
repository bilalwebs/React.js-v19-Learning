import React from "react";

const ProfileCard = ({ name, age, greeting, children }) => {
  return (
    <>
      <h1>ProfileCard</h1>
      <h3>{name}</h3>
      <h3>{age}</h3>
      <h3>{greeting}</h3>
      <div>{children}</div>
    </>
  );
};

export default ProfileCard;
