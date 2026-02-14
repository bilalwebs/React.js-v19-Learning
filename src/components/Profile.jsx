import React from "react";
import ProfileCard from "./ProfileCard";

const Profile = () => {
  return (
    <>
      <h1>Profile Card Challenge</h1>
      <ProfileCard
        name="Bilal "
        age={30}
        greeting={
          <div>
            <span>Hi Bilal</span>
          </div>
        }
      >
        <p>hoopies Hokcey</p>
        <button>Click Me</button>
      </ProfileCard>
    </>
  );
};

export default Profile;
