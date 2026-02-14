import "./ToggleSwitch.css";
import React, { useState } from "react";

const ToggleSwitch = () => {
  const [isOn, setisOn] = useState(false);

  const handleToggleSwitch = () => {
    setisOn(!isOn);
  };
  return (
    <>
      <h1>ToggleSwitch</h1>
      <div className="togle-switch" onChange={handleToggleSwitch}>
        <div className="switch">
          <span className="switch-state">{isOn ? "on" : "off"}</span>
        </div>
      </div>
    </>
  );
};

export default ToggleSwitch;
